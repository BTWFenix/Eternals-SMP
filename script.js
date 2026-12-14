
/* ============================================
   ETERNALS SMP - COMPLETE WEBSITE JAVASCRIPT
   Features:
   1. Floating Sky Blue Particles
   2. Smooth Scrolling
   3. Custom Player PNG Images
   4. Staff Cards
   5. Copy Server IP
   6. Java / Bedrock Tabs
   7. Scroll Reveal Animations
   8. Mobile Navigation
   9. FAQ Accordion
   10. Scroll Progress Bar
   11. Back To Top
============================================ */


/* ============================================
   1. WEBSITE CONFIGURATION
============================================ */

const CONFIG = {

    // Add another object here to list a new server on the website.
    servers: [
        {
            id: "public",
            name: "Vellorin",
            type: "Public",
            host: "Vellorin.aternos.me",
            javaPort: "41372",
            bedrockPort: "41372",
            version: "23.3"
        },
        {
            id: "recording",
            name: "RenderRealms",
            type: "Recording",
            host: "RenderRealms.aternos.me",
            javaPort: "22956",
            bedrockPort: "22956",
            version: "23.3"
        }
    ],

    owner: "Farhan",

    discord: "https://discord.gg/2JExghAaA",

    youtube: "https://youtube.com/@btwfenix?si=yOpI0d2MUn-d85Zo",


    // PLAYER IMAGES

    players: [

        {
            name: "BTWFenix",
            image: "images/players/farhan.png",
            role: "CONTENT CREATOR",
            about: "The Eternals SMP owner who shares the server's adventures.",
            specialty: "Video creation",
            playstyle: "Creative and community-focused"
        },

        {
            name: "Draven1552",
            image: "images/players/player1.png",
            role: "PVPER",
            about: "A combat-focused player who enjoys testing their skills.",
            specialty: "PvP and arena fights",
            playstyle: "Competitive"
        },

        {
            name: "PlayerTwo",
            image: "images/players/player2.png",
            role: "BUILDER",
            about: "A creative member who helps shape the world.",
            specialty: "Base and town builds",
            playstyle: "Creative"
        },

        {
            name: "PlayerThree",
            image: "images/players/player3.png",
            role: "MINER",
            about: "A resource gatherer who helps keep the community supplied.",
            specialty: "Mining and resource runs",
            playstyle: "Prepared and methodical"
        },

        {
            name: "PlayerFour",
            image: "images/players/player4.png",
            role: "EXPLORER",
            about: "An adventurer who enjoys discovering new places.",
            specialty: "Exploration",
            playstyle: "Curious and adventurous"
        },

        {
            name: "PlayerFive",
            image: "images/players/player5.png",
            role: "REDSTONE ENGINEER",
            about: "A technical player who enjoys useful contraptions.",
            specialty: "Redstone builds",
            playstyle: "Inventive"
        }

    ],


    // STAFF IMAGES

    staff: [

        {
            name: "Farhan",
            role: "OWNER",
            image: "images/players/farhan.png"
        },

        {
            name: "Draven",
            role: "ADMIN",
            image: "images/players/admin.png"
        },

        {
            name: "ModName",
            role: "MODERATOR",
            image: "images/players/mod.png"
        },

        {
            name: "HelperName",
            role: "HELPER",
            image: "images/players/helper.png"
        }

    ]

};


/* ============================================
   2. MAIN INITIALIZATION
============================================ */

document.addEventListener("DOMContentLoaded", () => {


    /* ========================================
       3. SERVER DETAILS
    ======================================== */

    const publicServer = CONFIG.servers.find(server => server.id === "public");
    const recordingServer = CONFIG.servers.find(server => server.id === "recording");
    const serverDirectory = document.getElementById("server-directory-grid");
    let selectedEdition = "java";

    function getServerAddress(server, edition) {

        const port = edition === "bedrock"
            ? server.bedrockPort
            : server.javaPort;

        return server.host + ":" + port;

    }

    document.querySelectorAll(
        "#hero-ip, #join-server-ip"
    ).forEach(element => {

        if (publicServer) {
            element.textContent = publicServer.host;
        }

    });

    const recordingIP = document.getElementById("recording-ip");
    const recordingPortLabel = document.getElementById("recording-port-label");
    const recordingServerName = document.getElementById("recording-server-name");

    if (recordingServer && recordingIP) {
        recordingIP.textContent = recordingServer.host;
    }

    if (recordingServer && recordingPortLabel) {
        recordingPortLabel.textContent =
            "JAVA PORT: " + recordingServer.javaPort +
            " | BEDROCK PORT: " + recordingServer.bedrockPort;
    }

    if (recordingServer && recordingServerName) {
        recordingServerName.textContent = recordingServer.name + " SERVER.";
    }

    if (serverDirectory) {

        serverDirectory.replaceChildren();

        CONFIG.servers.forEach(server => {

            const card = document.createElement("article");
            card.className = "server-directory-card reveal";

            const kind = document.createElement("span");
            kind.className = "server-type";
            kind.textContent = server.type + " SERVER";

            const name = document.createElement("h3");
            name.textContent = server.name;

            const version = document.createElement("p");
            version.className = "server-version";
            version.textContent = "Minecraft " + server.version + " · Java + Bedrock";

            const addresses = document.createElement("div");
            addresses.className = "server-address-list";

            [["Java", "java"], ["Bedrock", "bedrock"]].forEach(([label, edition]) => {

                const addressRow = document.createElement("div");
                addressRow.className = "server-address-row";

                const addressLabel = document.createElement("span");
                addressLabel.textContent = label;

                const address = document.createElement("strong");
                address.textContent = getServerAddress(server, edition);

                const copyButton = document.createElement("button");
                copyButton.className = "button server-copy-button";
                copyButton.type = "button";
                copyButton.textContent = "Copy " + label;
                copyButton.setAttribute("aria-label", "Copy " + label + " address for " + server.name);

                copyButton.addEventListener("click", async () => {

                    const serverAddress = getServerAddress(server, edition);

                    try {
                        await copyText(serverAddress);
                        showToast("✓ " + label + " address copied!");
                    } catch {
                        showToast(serverAddress);
                    }

                });

                addressRow.append(addressLabel, address, copyButton);
                addresses.appendChild(addressRow);

            });

            card.append(kind, name, version, addresses);
            serverDirectory.appendChild(card);

            requestAnimationFrame(() => card.classList.add("visible"));

        });

    }


    const edition = document.getElementById("server-edition");

    if (edition) {
        edition.textContent = publicServer
            ? "Java + Bedrock · " + publicServer.version
            : "Java + Bedrock";
    }


    const ownerName = document.getElementById("owner-name");

    if (ownerName) {
        ownerName.textContent = CONFIG.owner;
    }


    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    /* ========================================
       4. DISCORD AND YOUTUBE LINKS
    ======================================== */

    const discordLink = document.getElementById("discord-link");

    const footerDiscord = document.getElementById("footer-discord");

    if (discordLink) {
        discordLink.href = CONFIG.discord;
    }

    if (footerDiscord) {
        footerDiscord.href = CONFIG.discord;
    }


    /* ========================================
       5. TOAST NOTIFICATION
    ======================================== */

    const toast = document.getElementById("toast");

    let toastTimer;


    function showToast(message) {

        if (!toast) return;

        toast.textContent = message;

        toast.classList.add("show");

        clearTimeout(toastTimer);

        toastTimer = setTimeout(() => {

            toast.classList.remove("show");

        }, 2300);

    }


    /* ========================================
       6. COPY SERVER IP
    ======================================== */

    async function copyText(text) {

        if (
            navigator.clipboard &&
            window.isSecureContext
        ) {

            await navigator.clipboard.writeText(text);

            return;

        }


        const input = document.createElement("textarea");

        input.value = text;

        input.style.position = "fixed";

        input.style.opacity = "0";

        document.body.appendChild(input);

        input.select();

        const success = document.execCommand("copy");

        input.remove();

        if (!success) {
            throw new Error("Copy failed");
        }

    }


    document.querySelectorAll("[data-copy-ip]").forEach(button => {

        button.addEventListener("click", async () => {

            if (!publicServer) return;

            const address = getServerAddress(publicServer, selectedEdition);

            try {

                await copyText(address);

                showToast("✓ Server address copied!");

            } catch {

                showToast("Server address: " + address);

            }

        });

    });

    document.querySelectorAll("[data-copy-recording-ip]").forEach(button => {

        button.addEventListener("click", async () => {

            if (!recordingServer) return;

            const address = getServerAddress(recordingServer, selectedEdition);

            try {

                await copyText(address);

                showToast("✓ Recording server address copied!");

            } catch {

                showToast("Recording server: " + address);

            }

        });

    });


    /* ========================================
       7. RECORDING SERVER APPLICATION
    ======================================== */

    const recordingForm = document.getElementById("recording-form");
    const applicationSubmit = document.getElementById("application-submit");
    const formMessage = document.getElementById("form-message");
    const applicationEmail = "fenixverse0@gmail.com";

    if (recordingForm && applicationSubmit && formMessage) {

        recordingForm.addEventListener("submit", async event => {

            event.preventDefault();

            if (!recordingForm.reportValidity()) return;

            applicationSubmit.disabled = true;
            applicationSubmit.textContent = "Sending application...";
            formMessage.textContent = "";
            formMessage.classList.remove("error");

            try {

                const formData = Object.fromEntries(
                    new FormData(recordingForm).entries()
                );
                const response = await fetch(
                    "https://formsubmit.co/ajax/" + applicationEmail,
                    {
                    headers: {
                        "Content-Type": "application/json",
                        Accept: "application/json"
                    },
                    method: "POST",
                    body: JSON.stringify(
                        {
                            ...formData,
                            _replyto: formData.email,
                            _subject: "New Eternals SMP recording-server application",
                            _url: window.location.href
                        }
                    )
                    }
                );

                const result = await response.json().catch(() => ({}));

                if (
                    !response.ok ||
                    (result.success !== true && result.success !== "true")
                ) {
                    throw new Error(
                        response.status === 403
                            ? "Pehli baar FormSubmit activation email bhejta hai. Inbox/Spam check karo; activation ke baad dobara submit karo."
                            : result.message || "The application could not be sent. Please try again."
                    );
                }

                recordingForm.reset();
                formMessage.textContent = "Application sent successfully! We received your details.";

            } catch (error) {

                console.error("Recording application could not be sent:", error);
                formMessage.textContent = error instanceof TypeError
                    ? "Email service se connection nahi ho paaya. Internet connection check karke dobara try karo."
                    : error.message;
                formMessage.classList.add("error");

            } finally {

                applicationSubmit.disabled = false;
                applicationSubmit.textContent = "Submit Application →";

            }

        });

    }


    /* ========================================
       8. MOBILE NAVIGATION
    ======================================== */

    const menuButton = document.getElementById("menu-toggle");

    const navLinks = document.getElementById("nav-links");


    function closeMenu() {

        if (!menuButton || !navLinks) return;

        menuButton.classList.remove("active");

        navLinks.classList.remove("open");

    }


    if (menuButton && navLinks) {

        menuButton.addEventListener("click", () => {

            menuButton.classList.toggle("active");

            navLinks.classList.toggle("open");

        });


        navLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", closeMenu);

        });


        document.addEventListener("click", event => {

            if (
                !menuButton.contains(event.target) &&
                !navLinks.contains(event.target)
            ) {

                closeMenu();

            }

        });

    }


    /* ========================================
       8. SMOOTH SCROLLING
    ======================================== */

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const targetID = link.getAttribute("href");

            if (!targetID || targetID === "#") return;

            const target = document.querySelector(targetID);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({

                behavior: "smooth",

                block: "start"

            });

        });

    });


    /* ========================================
       9. SCROLL PROGRESS BAR
    ======================================== */

    const progressBar = document.getElementById("progress-bar");


    function updateProgress() {

        if (!progressBar) return;

        const scrollTop = window.scrollY;

        const totalHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const progress = totalHeight > 0
            ? (scrollTop / totalHeight) * 100
            : 0;

        progressBar.style.width = progress + "%";

    }


    /* ========================================
       10. BACK TO TOP
    ======================================== */

    const backToTop = document.getElementById("back-to-top");


    function updateBackToTop() {

        if (!backToTop) return;

        backToTop.classList.toggle(
            "show",
            window.scrollY > 400
        );

    }


    if (backToTop) {

        backToTop.addEventListener("click", () => {

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        });

    }


    window.addEventListener("scroll", () => {

        updateProgress();

        updateBackToTop();

    }, { passive: true });


    updateProgress();

    updateBackToTop();


    /* ========================================
       11. SCROLL REVEAL ANIMATIONS
    ======================================== */

    const revealElements = document.querySelectorAll(".reveal");


    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(

            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.12,
                rootMargin: "0px 0px -30px 0px"
            }

        );


        revealElements.forEach(element => {

            observer.observe(element);

        });

    } else {

        revealElements.forEach(element => {

            element.classList.add("visible");

        });

    }


    /* ========================================
       12. PLAYER CARDS WITH CUSTOM PNG
    ======================================== */

    const playersGrid = document.getElementById("players-grid");

    function playerFallbackImage(name) {

        const initials = name.replace(/[^a-z0-9]/gi, "").slice(0, 2).toUpperCase() || "MC";
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#e8f6ff"/><text x="50" y="59" text-anchor="middle" font-family="Arial,sans-serif" font-size="32" font-weight="700" fill="#0874c5">${initials}</text></svg>`;

        return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);

    }


    if (playersGrid) {

        playersGrid.innerHTML = "";

        CONFIG.players.forEach(player => {

            const card = document.createElement("button");

            card.className = "player-card reveal";
            card.type = "button";
            card.setAttribute("aria-haspopup", "dialog");
            card.setAttribute("aria-controls", "profile-modal");
            card.setAttribute("aria-label", "View " + player.name + "'s player details");


            // PLAYER IMAGE

            const avatar = document.createElement("img");

            avatar.src = player.image;

            avatar.alt = player.name;

            avatar.loading = "lazy";


            avatar.onerror = () => {

                avatar.onerror = null;

                avatar.src = playerFallbackImage(player.name);

            };


            // PLAYER NAME

            const name = document.createElement("strong");

            name.textContent = player.name;


            // PLAYER ROLE

            const role = document.createElement("small");

            role.textContent = player.role;


            card.appendChild(avatar);

            card.appendChild(name);

            card.appendChild(role);


            playersGrid.appendChild(card);

            card.addEventListener("click", () => openPlayerProfile(player, card));


            // Animate newly generated card

            requestAnimationFrame(() => {

                card.classList.add("visible");

            });

        });

    }

    const profileModal = document.getElementById("profile-modal");
    const profileClose = document.getElementById("profile-close");
    let activePlayerCard = null;

    function openPlayerProfile(player, card) {

        if (!profileModal) return;

        const profileImage = document.getElementById("profile-image");

        profileImage.onerror = () => {
            profileImage.onerror = null;
            profileImage.src = playerFallbackImage(player.name);
        };
        profileImage.src = player.image;
        profileImage.alt = player.name + " avatar";
        document.getElementById("profile-name").textContent = player.name;
        document.getElementById("profile-role").textContent = player.role;
        document.getElementById("profile-about").textContent = player.about;
        document.getElementById("profile-specialty").textContent = player.specialty;
        document.getElementById("profile-playstyle").textContent = player.playstyle;

        activePlayerCard = card;
        profileModal.classList.add("open");
        profileModal.setAttribute("aria-hidden", "false");
        profileClose.focus();

    }

    function closePlayerProfile() {

        if (!profileModal) return;

        profileModal.classList.remove("open");
        profileModal.setAttribute("aria-hidden", "true");

        if (activePlayerCard) {
            activePlayerCard.focus();
            activePlayerCard = null;
        }

    }

    if (profileClose) {
        profileClose.addEventListener("click", closePlayerProfile);
    }

    if (profileModal) {

        profileModal.addEventListener("click", event => {

            if (event.target === profileModal) {
                closePlayerProfile();
            }

        });

        document.addEventListener("keydown", event => {

            if (event.key === "Escape" && profileModal.classList.contains("open")) {
                closePlayerProfile();
            }

        });

    }


    /* ========================================
       14. STAFF CARDS WITH CUSTOM PNG
    ======================================== */

    const staffGrid = document.getElementById("staff-grid");


    if (staffGrid) {

        staffGrid.innerHTML = "";

        CONFIG.staff.forEach(member => {

            const card = document.createElement("article");

            card.className = "staff-card";


            const avatar = document.createElement("img");

            avatar.src = member.image;

            avatar.alt = member.name;

            avatar.loading = "lazy";


            avatar.onerror = () => {

                avatar.onerror = null;

                avatar.src =
                    "https://placehold.co/100x100/e8f6ff/0874c5?text=MC";

            };


            const name = document.createElement("strong");

            name.textContent = member.name;


            const role = document.createElement("small");

            role.textContent = member.role;


            card.appendChild(avatar);

            card.appendChild(name);

            card.appendChild(role);


            staffGrid.appendChild(card);

        });

    }


    /* ========================================
       14. JAVA / BEDROCK SWITCH
    ======================================== */

    const editionTabs = document.querySelectorAll(".edition-tab");

    const joinIP = document.getElementById("join-ip");

    const joinServerIP = document.getElementById("join-server-ip");

    const portLabel = document.getElementById("join-port-label");

    const joinSteps = document.getElementById("join-steps");


    function updateEdition(editionName) {

        if (!publicServer) return;

        selectedEdition = editionName === "bedrock" ? "bedrock" : "java";

        editionTabs.forEach(tab => {

            tab.classList.toggle(
                "active",
                tab.dataset.edition === selectedEdition
            );

        });


        const port = selectedEdition === "bedrock"
            ? publicServer.bedrockPort
            : publicServer.javaPort;


        if (joinIP) {

            joinIP.textContent = publicServer.host + ":" + port;

        }


        if (joinServerIP) {

            joinServerIP.textContent = publicServer.host;

        }


        if (portLabel) {

            portLabel.textContent = "PORT: " + port;

        }


        if (joinSteps) {

            const descriptions = joinSteps.querySelectorAll(
                ".join-step p"
            );


            const messages = selectedEdition === "bedrock"

                ? [
                    "Open Minecraft Bedrock Edition.",
                    "Go to Play, then Servers and select Add Server.",
                    publicServer.host,
                    "Enter port " + publicServer.bedrockPort + " and connect."
                ]

                : [
                    "Launch Minecraft Java Edition.",
                    "Go to Multiplayer and select Add Server.",
                    publicServer.host + ":" + publicServer.javaPort,
                    "Save the server and connect to start playing."
                ];


            descriptions.forEach((description, index) => {

                if (messages[index]) {

                    description.textContent = messages[index];

                }

            });

        }

    }


    editionTabs.forEach(tab => {

        tab.addEventListener("click", () => {

            updateEdition(tab.dataset.edition);

        });

    });

    updateEdition(selectedEdition);


    /* ========================================
       15. FAQ ACCORDION
    ======================================== */

    const faqItems = document.querySelectorAll(".faq-item");


    faqItems.forEach(item => {

        const question = item.querySelector(".faq-question");

        if (!question) return;


        question.addEventListener("click", () => {

            const wasOpen = item.classList.contains("open");


            faqItems.forEach(other => {

                other.classList.remove("open");

                const otherQuestion =
                    other.querySelector(".faq-question");

                if (otherQuestion) {

                    otherQuestion.setAttribute(
                        "aria-expanded",
                        "false"
                    );

                }

            });


            if (!wasOpen) {

                item.classList.add("open");

                question.setAttribute(
                    "aria-expanded",
                    "true"
                );

            }

        });

        question.setAttribute("aria-expanded", "false");

    });


    /* ========================================
       16. ACTIVE NAVIGATION LINK
    ======================================== */

    const sections = document.querySelectorAll(
        "main section[id]"
    );

    const navAnchors = document.querySelectorAll(
        '.nav-links a[href^="#"]'
    );


    if ("IntersectionObserver" in window) {

        const sectionObserver = new IntersectionObserver(

            entries => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) return;

                    navAnchors.forEach(link => {

                        link.classList.toggle(
                            "active",
                            link.getAttribute("href") ===
                            "#" + entry.target.id
                        );

                    });

                });

            },

            {
                rootMargin: "-30% 0px -60% 0px"
            }

        );


        sections.forEach(section => {

            sectionObserver.observe(section);

        });

    }


    /* ========================================
       17. SKY BLUE PARTICLE ANIMATION
       FULL WEBSITE PARTICLES
    ======================================== */

    const particleCanvas = document.createElement("canvas");

    particleCanvas.id = "website-particles";

    particleCanvas.style.cssText = `
        position: fixed;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 999;
        opacity: 0.75;
    `;


    document.body.appendChild(particleCanvas);


    const ctx = particleCanvas.getContext("2d");


    let particles = [];

    let width = window.innerWidth;

    let height = window.innerHeight;


    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    const particleCount = reducedMotion
        ? 0
        : width < 600 ? 32 : 65;


    class Particle {

        constructor() {

            this.reset(true);

        }


        reset(initial = false) {

            this.x = Math.random() * width;

            this.y = initial
                ? Math.random() * height
                : height + Math.random() * 30;

            this.size = Math.random() * 2.5 + 0.7;

            this.speedX = (Math.random() - 0.5) * 0.45;

            this.speedY = -(Math.random() * 0.65 + 0.2);

            this.opacity = Math.random() * 0.55 + 0.2;

            this.glow = Math.random() * 8 + 5;

        }


        update() {

            this.x += this.speedX;

            this.y += this.speedY;


            if (this.y < -10) {

                this.reset();

            }


            if (this.x < -10) {

                this.x = width + 10;

            }


            if (this.x > width + 10) {

                this.x = -10;

            }

        }


        draw() {

            ctx.beginPath();

            ctx.arc(
                this.x,
                this.y,
                this.size,
                0,
                Math.PI * 2
            );


            ctx.fillStyle =
                `rgba(60, 190, 255, ${this.opacity})`;


            ctx.shadowBlur = this.glow;

            ctx.shadowColor = "#38bdf8";

            ctx.fill();

            ctx.shadowBlur = 0;

        }

    }


    function resizeCanvas() {

        width = window.innerWidth;

        height = window.innerHeight;


        const dpr = Math.min(
            window.devicePixelRatio || 1,
            2
        );


        particleCanvas.width = width * dpr;

        particleCanvas.height = height * dpr;


        particleCanvas.style.width = width + "px";

        particleCanvas.style.height = height + "px";


        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);


        const newCount = reducedMotion
            ? 0
            : width < 600 ? 32 : 65;


        while (particles.length < newCount) {

            particles.push(new Particle());

        }


        particles.length = newCount;

    }


    function animateParticles() {

        ctx.clearRect(0, 0, width, height);


        particles.forEach(particle => {

            particle.update();

            particle.draw();

        });


        // Draw subtle connecting lines

        ctx.lineWidth = 0.5;


        for (let i = 0; i < particles.length; i++) {

            for (let j = i + 1; j < particles.length; j++) {

                const dx = particles[i].x - particles[j].x;

                const dy = particles[i].y - particles[j].y;

                const distance = Math.sqrt(dx * dx + dy * dy);


                if (distance < 105) {

                    ctx.beginPath();

                    ctx.moveTo(
                        particles[i].x,
                        particles[i].y
                    );

                    ctx.lineTo(
                        particles[j].x,
                        particles[j].y
                    );


                    ctx.strokeStyle =
                        `rgba(56, 189, 248, ${
                            0.12 * (1 - distance / 105)
                        })`;


                    ctx.stroke();

                }

            }

        }


        requestAnimationFrame(animateParticles);

    }


    resizeCanvas();

    animateParticles();


    window.addEventListener("resize", resizeCanvas);


    /* ========================================
       18. FINISHED
    ======================================== */

    console.log(
        "%c ETERNALS SMP WEBSITE LOADED ",
        "background:#079de8;color:white;font-size:16px;padding:10px;"
    );

});


