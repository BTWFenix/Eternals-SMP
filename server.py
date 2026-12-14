import json
import mimetypes
import os
import re
import smtplib
import time
from email.message import EmailMessage
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Lock
from urllib.error import HTTPError, URLError
from urllib.parse import quote, unquote, urlsplit
from urllib.request import Request, urlopen


ROOT = Path(__file__).resolve().parent
MAX_REQUEST_BYTES = 16_384
RATE_LIMIT_WINDOW = 600
RATE_LIMIT_MAX_REQUESTS = 5
APPLICATIONS_BY_IP = {}
APPLICATIONS_LOCK = Lock()
APPLICATION_EMAIL = "fenixverse0@gmail.com"
ALLOWED_ROLES = {
    "",
    "Builder",
    "PvPer",
    "Miner",
    "Explorer",
    "Content Creator",
    "Other",
}
EMAIL_PATTERN = re.compile(r"^[^@\s]{1,64}@[^@\s]{1,253}\.[^@\s]{2,}$")


def load_local_config():
    config_path = ROOT / ".env"

    if not config_path.is_file():
        return

    allowed_keys = {
        "EMAIL_PROVIDER",
        "SMTP_HOST",
        "SMTP_PORT",
        "SMTP_USER",
        "SMTP_PASSWORD",
        "APPLICATION_EMAIL",
    }

    for line in config_path.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue

        key, value = line.split("=", 1)
        key = key.strip()
        value = value.strip().strip("\"'")

        if key in allowed_keys:
            os.environ.setdefault(key, value)


def send_application(application, source_url=""):
    provider = os.environ.get("EMAIL_PROVIDER", "smtp").strip().lower()
    recipient = os.environ.get("APPLICATION_EMAIL", APPLICATION_EMAIL)

    if provider == "formsubmit":
        submission = {
            **application,
            "_replyto": application["email"],
            "_subject": "New Eternals SMP recording-server application",
        }
        if source_url:
            submission["_url"] = source_url

        request = Request(
            "https://formsubmit.co/ajax/" + quote(recipient, safe="@"),
            data=json.dumps(submission).encode("utf-8"),
            headers={
                "Content-Type": "application/json",
                "Accept": "application/json",
                "User-Agent": "EternalsSMP/1.0",
            },
            method="POST",
        )

        try:
            with urlopen(request, timeout=20) as response:
                result = json.loads(response.read().decode("utf-8"))
        except HTTPError as error:
            raise RuntimeError(
                "Email service returned HTTP %s. Check that the recipient completed FormSubmit's email activation."
                % error.code
            ) from error
        except (URLError, TimeoutError) as error:
            raise RuntimeError("Could not connect to the email service. Please try again later.") from error
        except (UnicodeDecodeError, json.JSONDecodeError) as error:
            raise RuntimeError("Email service returned an unexpected response.") from error

        if not isinstance(result, dict):
            raise RuntimeError("Email service returned an unexpected response.")

        if result.get("success") not in (True, "true"):
            raise RuntimeError(
                result.get("message", "Email service did not accept the application.")
            )
        return

    if provider != "smtp":
        raise RuntimeError("EMAIL_PROVIDER must be set to 'smtp' or 'formsubmit'.")

    smtp_host = os.environ.get("SMTP_HOST", "smtp.gmail.com")
    smtp_port = int(os.environ.get("SMTP_PORT", "587"))
    smtp_user = os.environ.get("SMTP_USER", APPLICATION_EMAIL)
    smtp_password = os.environ.get("SMTP_PASSWORD", "")

    if not smtp_password:
        raise RuntimeError("Gmail App Password missing. Add SMTP_PASSWORD to the local .env file and restart the server.")

    message = EmailMessage()
    message["Subject"] = "New Eternals SMP recording-server application"
    message["From"] = smtp_user
    message["To"] = recipient
    message["Reply-To"] = application["email"]
    message.set_content(
        "\n".join(
            [
                "New recording-server application",
                "",
                "Real name: " + application["name"],
                "Email: " + application["email"],
                "Minecraft IGN: " + application["minecraft_ign"],
                "Preferred role: " + (application["preferred_role"] or "Not specified"),
                "",
                "Additional message:",
                application["message"] or "Not provided",
            ]
        )
    )

    with smtplib.SMTP(smtp_host, smtp_port, timeout=20) as smtp:
        smtp.ehlo()
        smtp.starttls()
        smtp.ehlo()
        smtp.login(smtp_user, smtp_password)
        smtp.send_message(message)


class WebsiteHandler(BaseHTTPRequestHandler):
    server_version = "EternalsSMP/1.0"

    def log_message(self, format_string, *args):
        if self.path.startswith("/api/"):
            status = args[1] if len(args) > 1 else ""
            print("API request from %s: %s" % (self.client_address[0], status))
            return
        super().log_message(format_string, *args)

    def send_json(self, status, payload):
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        path = urlsplit(self.path).path
        if path == "/api/health":
            self.send_json(200, {"status": "ok"})
            return

        relative_path = "index.html" if path == "/" else unquote(path.lstrip("/"))
        target = (ROOT / relative_path).resolve()

        if ROOT not in target.parents and target != ROOT:
            self.send_error(404)
            return
        if target == ROOT / "server.py" or not target.is_file():
            self.send_error(404)
            return
        if target.suffix.lower() not in {".html", ".css", ".js", ".png", ".jpg", ".jpeg", ".webp", ".svg", ".ico"}:
            self.send_error(404)
            return

        content = target.read_bytes()
        content_type = mimetypes.guess_type(str(target))[0] or "application/octet-stream"
        self.send_response(200)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(content)))
        self.end_headers()
        self.wfile.write(content)

    def do_POST(self):
        if urlsplit(self.path).path != "/api/applications":
            self.send_json(404, {"error": "Endpoint not found."})
            return

        content_type = self.headers.get("Content-Type", "").split(";", 1)[0].strip().lower()
        if content_type != "application/json":
            self.send_json(415, {"error": "Send the application as JSON."})
            return

        try:
            content_length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            self.send_json(400, {"error": "Invalid request size."})
            return
        if content_length < 1 or content_length > MAX_REQUEST_BYTES:
            self.send_json(413, {"error": "Application is too large or empty."})
            return

        now = time.time()
        client_ip = self.client_address[0]
        with APPLICATIONS_LOCK:
            recent_requests = [
                timestamp
                for timestamp in APPLICATIONS_BY_IP.get(client_ip, [])
                if now - timestamp < RATE_LIMIT_WINDOW
            ]
            if len(recent_requests) >= RATE_LIMIT_MAX_REQUESTS:
                self.send_json(429, {"error": "Too many applications. Please try again later."})
                return
            recent_requests.append(now)
            APPLICATIONS_BY_IP[client_ip] = recent_requests

        try:
            payload = json.loads(self.rfile.read(content_length).decode("utf-8"))
        except (UnicodeDecodeError, json.JSONDecodeError):
            self.send_json(400, {"error": "Application data is not valid JSON."})
            return
        if not isinstance(payload, dict):
            self.send_json(400, {"error": "Application data must be an object."})
            return

        application = {
            "name": payload.get("name"),
            "email": payload.get("email"),
            "minecraft_ign": payload.get("minecraft_ign"),
            "preferred_role": payload.get("preferred_role", ""),
            "message": payload.get("message", ""),
        }

        if not all(isinstance(application[key], str) for key in application):
            self.send_json(400, {"error": "Please check all application fields."})
            return

        application = {key: value.strip() for key, value in application.items()}
        if not application["name"] or len(application["name"]) > 100:
            self.send_json(400, {"error": "Enter a real name (up to 100 characters)."})
            return
        if len(application["email"]) > 254 or not EMAIL_PATTERN.fullmatch(application["email"]):
            self.send_json(400, {"error": "Enter a valid email address."})
            return
        if not re.fullmatch(r"[A-Za-z0-9_]{1,16}", application["minecraft_ign"]):
            self.send_json(400, {"error": "Enter a valid Minecraft IGN (up to 16 letters, numbers, or underscores)."})
            return
        if application["preferred_role"] not in ALLOWED_ROLES:
            self.send_json(400, {"error": "Choose a valid preferred role."})
            return
        if len(application["message"]) > 2000:
            self.send_json(400, {"error": "The additional message must be 2000 characters or fewer."})
            return

        source_url = ""
        referer = self.headers.get("Referer", "")
        origin = self.headers.get("Origin", "")
        request_host = self.headers.get("Host", "")

        if referer:
            referer_parts = urlsplit(referer)
            if referer_parts.scheme == "https" and referer_parts.netloc == request_host:
                source_url = referer
        elif origin:
            origin_parts = urlsplit(origin)
            if origin_parts.scheme == "https" and origin_parts.netloc == request_host:
                source_url = origin + "/"

        try:
            send_application(application, source_url)
        except smtplib.SMTPAuthenticationError:
            print("Application email failed: Gmail rejected SMTP credentials.")
            self.send_json(
                503,
                {"error": "Gmail ne App Password accept nahi kiya. .env mein sahi App Password check karke server restart karein."},
            )
            return
        except (OSError, smtplib.SMTPException, RuntimeError, ValueError) as error:
            print("Application email failed: %s" % type(error).__name__)
            self.send_json(
                503,
                {"error": str(error) if isinstance(error, RuntimeError) else "Email abhi deliver nahi ho pa rahi. PowerShell terminal mein server error check karein."},
            )
            return

        self.send_json(200, {"success": True, "message": "Application sent successfully."})


def main():
    load_local_config()
    host = os.environ.get("HOST", "127.0.0.1")
    port = int(os.environ.get("PORT", "8000"))
    server = ThreadingHTTPServer((host, port), WebsiteHandler)
    print("Eternals SMP website running at http://%s:%s" % (host, port))
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopping website server.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
