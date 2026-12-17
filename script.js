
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

    upiId: "9139985536@fam",
    paymentQr: "images/fampay-qr.png",

    ranks: [
        { id: "vip", name: "VIP", price: 5 },
        { id: "hunter", name: "Hunter", price: 15 },
        { id: "dominator", name: "Dominator", price: 25 }
    ],

    upiApps: [
        { id: "gpay", name: "Google Pay", mark: "G", packageName: "com.google.android.apps.nbu.paisa.user", website: "https://pay.google.com/intl/en_in/about/" },
        { id: "phonepe", name: "PhonePe", mark: "P", packageName: "com.phonepe.app", website: "https://www.phonepe.com/" },
        { id: "paytm", name: "Paytm", mark: "P", packageName: "net.one97.paytm", website: "https://paytm.com/" },
        { id: "fampay", name: "FamPay", mark: "F", packageName: "com.fampay.in", website: "https://www.famapp.in/" },
        { id: "navi", name: "Navi UPI", mark: "N", packageName: "com.naviapp", website: "https://navi.com/" },
        { id: "other", name: "Other UPI app", mark: "UPI", website: "https://play.google.com/store/search?q=UPI+payment+apps&c=apps" }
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
            name: "VIRANDAVA",
            image: "images/players/arpit.png",
            role: "PVPER",
            about: "A combat-focused player who enjoys PvP battles and testing skills.",
            specialty: "PvP and arena fights",
            playstyle: "Competitive"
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
            image: "images/players/farhan.png",
            skin: "images/staff skin/BTWFenix.png",
            about: "Farhan is the owner of Eternals SMP and leads the server's community and vision.",
            specialty: "Server leadership",
            playstyle: "Community-focused"
        },

        {
            name: "Tarun",
            role: "CO-OWNER · Robinxt",
            image: "images/players/tarun.png",
            skin: "images/staff skin/Robinxt.png",
            about: "Tarun, known in-game as Robinxt, is a co-owner of Eternals SMP.",
            specialty: "Co-ownership and world building",
            playstyle: "Creative and collaborative"
        },

        {
            name: "Draven",
            role: "ADMIN",
            image: "images/players/admin.png",
            skin: "images/staff skin/Draven.png",
            about: "Draven helps manage the server and supports players as an administrator.",
            specialty: "Server administration",
            playstyle: "Helpful and organized"
        },

        {
            name: "VIRANDAVA",
            role: "MODERATOR",
            image: "images/players/arpit.png",
            skin: "images/staff skin/VIRANDAVA.png",
            about: "VIRANDAVA is a moderator who helps manage the community and supports players.",
            specialty: "Moderation and player support",
            playstyle: "Fair and helpful"
        }

    ]

};


/* ============================================
   2. MAIN INITIALIZATION
============================================ */

document.addEventListener("DOMContentLoaded", () => {

    const siteLoader = document.getElementById("site-loader");

    if (siteLoader) {
        window.setTimeout(() => {
            siteLoader.classList.add("is-hidden");
            siteLoader.setAttribute("aria-hidden", "true");
            window.setTimeout(() => siteLoader.remove(), 450);
        }, 450);
    }

    /* ========================================
       MINE DASH ARCADE GAME
    ======================================== */

    const gameCanvas = document.getElementById("arcade-canvas");
    const gameContext = gameCanvas && gameCanvas.getContext("2d");
    const gameStart = document.getElementById("game-start");
    const gameJump = document.getElementById("game-jump");
    const gameScore = document.getElementById("game-score");
    const gameStatus = document.getElementById("game-status");
    const arcadeSection = document.getElementById("arcade");

    if (gameCanvas && gameContext && gameStart && gameJump && gameScore && gameStatus) {
        const gameWidth = gameCanvas.width;
        const gameHeight = gameCanvas.height;
        const groundY = 306;
        const player = { x: 112, y: groundY - 42, width: 32, height: 42, velocityY: 0, onGround: true };
        let obstacles = [];
        let running = false;
        let score = 0;
        let speed = 5;
        let spawnTimer = 1000;
        let previousTime = 0;
        let animationFrame = 0;
        let worldOffset = 0;

        function drawBlock(x, y, width, height, color, highlight) {
            gameContext.fillStyle = color;
            gameContext.fillRect(x, y, width, height);
            gameContext.fillStyle = highlight;
            gameContext.fillRect(x, y, width, 6);
            gameContext.fillStyle = "rgba(0, 0, 0, .14)";
            gameContext.fillRect(x + width - 6, y + 6, 6, height - 6);
        }

        function drawScene() {
            const sky = gameContext.createLinearGradient(0, 0, 0, gameHeight);
            sky.addColorStop(0, "#83c9f3");
            sky.addColorStop(1, "#d5f1ff");
            gameContext.fillStyle = sky;
            gameContext.fillRect(0, 0, gameWidth, gameHeight);

            gameContext.fillStyle = "rgba(255, 255, 255, .78)";
            [90, 310, 590].forEach((cloudX, index) => {
                const x = ((cloudX - worldOffset * (index + 1) * .09) % (gameWidth + 120) + gameWidth + 120) % (gameWidth + 120) - 60;
                const y = 55 + index * 19;
                gameContext.fillRect(x, y, 56, 12);
                gameContext.fillRect(x + 13, y - 10, 25, 12);
            });

            gameContext.fillStyle = "#94c995";
            gameContext.beginPath();
            gameContext.moveTo(0, groundY);
            for (let x = -40; x <= gameWidth + 80; x += 80) {
                const hillY = 236 + Math.sin((x + worldOffset * .18) * .012) * 17;
                gameContext.lineTo(x, hillY);
                gameContext.lineTo(x + 80, groundY);
            }
            gameContext.lineTo(gameWidth, groundY);
            gameContext.closePath();
            gameContext.fill();

            gameContext.fillStyle = "#70aa68";
            gameContext.fillRect(0, groundY, gameWidth, gameHeight - groundY);
            gameContext.fillStyle = "#9c744b";
            gameContext.fillRect(0, groundY + 9, gameWidth, gameHeight - groundY - 9);
            gameContext.fillStyle = "#4d9653";
            gameContext.fillRect(0, groundY, gameWidth, 9);

            const tileOffset = worldOffset % 42;
            for (let x = -tileOffset; x < gameWidth; x += 42) {
                gameContext.fillStyle = "rgba(255, 255, 255, .12)";
                gameContext.fillRect(x + 9, groundY + 20, 12, 9);
                gameContext.fillStyle = "rgba(64, 46, 34, .18)";
                gameContext.fillRect(x + 27, groundY + 43, 8, 8);
            }

            obstacles.forEach(obstacle => {
                drawBlock(obstacle.x, groundY - obstacle.height, obstacle.width, obstacle.height, "#4e9a58", "#78c66b");
                gameContext.fillStyle = "#264b36";
                gameContext.fillRect(obstacle.x + 7, groundY - obstacle.height + 13, 5, 6);
                gameContext.fillRect(obstacle.x + obstacle.width - 12, groundY - obstacle.height + 13, 5, 6);
            });

            drawBlock(player.x, player.y, player.width, player.height, "#287bb8", "#49b5e8");
            gameContext.fillStyle = "#d9a77d";
            gameContext.fillRect(player.x + 5, player.y + 4, 22, 16);
            gameContext.fillStyle = "#402d32";
            gameContext.fillRect(player.x + 9, player.y + 10, 4, 4);
            gameContext.fillRect(player.x + 21, player.y + 10, 4, 4);
            gameContext.fillStyle = "#354a62";
            gameContext.fillRect(player.x + 4, player.y + player.height - 5, 10, 5);
            gameContext.fillRect(player.x + 20, player.y + player.height - 5, 10, 5);

            if (!running && score === 0) {
                gameContext.fillStyle = "rgba(8, 31, 51, .52)";
                gameContext.fillRect(0, 0, gameWidth, gameHeight);
                gameContext.fillStyle = "#ffffff";
                gameContext.textAlign = "center";
                gameContext.font = "900 25px Inter, sans-serif";
                gameContext.fillText("YOUR ADVENTURE STARTS HERE", gameWidth / 2, 145);
                gameContext.font = "600 14px Inter, sans-serif";
                gameContext.fillText("Jump over the blocks to keep running", gameWidth / 2, 175);
            }
        }

        function jump() {
            if (!running || !player.onGround) return;
            player.velocityY = -14;
            player.onGround = false;
        }

        function endRun() {
            running = false;
            gameJump.disabled = true;
            gameStart.disabled = false;
            gameStart.innerHTML = "Run again <span>↻</span>";
            gameStatus.textContent = "The run is over! You made it " + Math.floor(score) + " blocks. Try again?";
            gameContext.fillStyle = "rgba(8, 24, 43, .48)";
            gameContext.fillRect(0, 0, gameWidth, gameHeight);
            gameContext.fillStyle = "#fff";
            gameContext.textAlign = "center";
            gameContext.font = "900 34px Inter, sans-serif";
            gameContext.fillText("NICE RUN!", gameWidth / 2, 145);
            gameContext.font = "700 18px Inter, sans-serif";
            gameContext.fillText(Math.floor(score) + " BLOCKS", gameWidth / 2, 178);
            gameContext.textAlign = "start";
        }

        function updateGame(timestamp) {
            if (!running) return;
            const delta = Math.min(timestamp - (previousTime || timestamp), 40);
            previousTime = timestamp;
            const frameScale = delta / 16.67;
            worldOffset += speed * frameScale;
            score += delta * .012;
            speed = Math.min(9, 5 + score / 250);
            spawnTimer -= delta;

            player.y += player.velocityY * frameScale;
            player.velocityY += .72 * frameScale;
            if (player.y >= groundY - player.height) {
                player.y = groundY - player.height;
                player.velocityY = 0;
                player.onGround = true;
            }

            if (spawnTimer <= 0) {
                const height = 32 + Math.floor(Math.random() * 22);
                obstacles.push({ x: gameWidth + 12, width: 30 + Math.floor(Math.random() * 13), height });
                spawnTimer = Math.max(720, 1050 + Math.random() * 650 - score * 1.5);
            }

            obstacles = obstacles.filter(obstacle => obstacle.x + obstacle.width > -10);
            for (const obstacle of obstacles) {
                obstacle.x -= speed * frameScale;
                const playerRight = player.x + player.width - 5;
                const playerLeft = player.x + 5;
                const playerBottom = player.y + player.height - 3;
                const obstacleTop = groundY - obstacle.height + 4;
                if (
                    playerRight > obstacle.x + 4 &&
                    playerLeft < obstacle.x + obstacle.width - 4 &&
                    playerBottom > obstacleTop
                ) {
                    endRun();
                    return;
                }
            }

            gameScore.textContent = String(Math.floor(score)).padStart(4, "0");
            drawScene();
            animationFrame = window.requestAnimationFrame(updateGame);
        }

        function startRun() {
            window.cancelAnimationFrame(animationFrame);
            obstacles = [];
            score = 0;
            speed = 5;
            spawnTimer = 1050;
            previousTime = 0;
            player.y = groundY - player.height;
            player.velocityY = 0;
            player.onGround = true;
            running = true;
            gameScore.textContent = "0000";
            gameStatus.textContent = "Run! Jump over the blocks and keep going.";
            gameStart.textContent = "Restart run";
            gameJump.disabled = false;
            animationFrame = window.requestAnimationFrame(updateGame);
        }

        gameStart.addEventListener("click", startRun);
        gameJump.addEventListener("click", jump);
        gameCanvas.addEventListener("pointerdown", () => {
            if (running) jump();
        });

        document.addEventListener("keydown", event => {
            if (!running || event.repeat) return;
            const activeElement = document.activeElement;
            if (activeElement && /^(INPUT|TEXTAREA|SELECT)$/.test(activeElement.tagName)) return;
            if (!arcadeSection) return;
            const bounds = arcadeSection.getBoundingClientRect();
            if (bounds.bottom <= 0 || bounds.top >= window.innerHeight) return;
            if (event.code === "Space" || event.code === "ArrowUp" || event.key.toLowerCase() === "w") {
                event.preventDefault();
                jump();
            }
        });

        document.addEventListener("visibilitychange", () => {
            if (document.hidden && running) endRun();
        });

        drawScene();
    }

    /* ========================================
       CREATIVE BLOCK BUILDER
    ======================================== */

    const builderBoard = document.getElementById("builder-board");
    const builderStatus = document.getElementById("builder-status");
    const builderReset = document.getElementById("builder-reset");
    const builderEraser = document.getElementById("builder-eraser");
    const buildTools = document.querySelectorAll("[data-build-tool]");

    if (builderBoard && builderStatus && builderReset && builderEraser) {
        const columns = 10;
        const rows = 7;
        const blockNames = {
            grass: "Grass",
            dirt: "Dirt",
            stone: "Stone",
            wood: "Wood",
            leaves: "Leaves",
            water: "Water"
        };
        const world = Array(columns * rows).fill(null);
        const cells = [];
        let selectedBlock = "grass";
        let eraserSelected = false;

        function setStarterWorld() {
            world.fill(null);
            for (let column = 0; column < columns; column++) {
                world[5 * columns + column] = "grass";
                world[6 * columns + column] = "dirt";
            }

            world[4 * columns + 3] = "wood";
            world[3 * columns + 3] = "wood";
            world[2 * columns + 2] = "leaves";
            world[2 * columns + 3] = "leaves";
            world[2 * columns + 4] = "leaves";
            world[3 * columns + 2] = "leaves";
            world[3 * columns + 4] = "leaves";
            world[4 * columns + 8] = "stone";
            world[4 * columns + 9] = "stone";
        }

        function updateCell(index) {
            const cell = cells[index];
            const block = world[index];
            const row = Math.floor(index / columns) + 1;
            const column = (index % columns) + 1;
            const description = block ? blockNames[block] + " block" : "empty sky";
            cell.className = "builder-cell" + (block ? " block-" + block : "");
            cell.setAttribute("aria-label", "Row " + row + ", column " + column + ": " + description);
            cell.title = "Row " + row + ", column " + column + ": " + description;
        }

        function renderWorld() {
            cells.forEach((cell, index) => updateCell(index));
        }

        function updateTools() {
            buildTools.forEach(tool => {
                const selected = !eraserSelected && tool.dataset.buildTool === selectedBlock;
                tool.classList.toggle("selected", selected);
                tool.setAttribute("aria-pressed", String(selected));
            });
            builderEraser.classList.toggle("selected", eraserSelected);
            builderEraser.setAttribute("aria-pressed", String(eraserSelected));
        }

        function updateTile(index) {
            if (eraserSelected) {
                if (!world[index]) {
                    builderStatus.textContent = "That tile is already empty. Choose another one.";
                    return;
                }
                world[index] = null;
                builderStatus.textContent = "Block removed. Keep shaping your world.";
            } else {
                world[index] = selectedBlock;
                builderStatus.textContent = blockNames[selectedBlock] + " placed. Keep building!";
            }
            updateCell(index);
        }

        for (let index = 0; index < world.length; index++) {
            const cell = document.createElement("button");
            cell.className = "builder-cell";
            cell.type = "button";
            cell.addEventListener("click", () => updateTile(index));
            cell.addEventListener("contextmenu", event => {
                event.preventDefault();
                world[index] = null;
                updateCell(index);
                builderStatus.textContent = "Block removed. Keep shaping your world.";
            });
            cells.push(cell);
            builderBoard.appendChild(cell);
        }

        buildTools.forEach(tool => {
            tool.addEventListener("click", () => {
                selectedBlock = tool.dataset.buildTool;
                eraserSelected = false;
                updateTools();
                builderStatus.textContent = blockNames[selectedBlock] + " selected. Tap a tile to place it.";
            });
        });

        builderEraser.addEventListener("click", () => {
            eraserSelected = !eraserSelected;
            updateTools();
            builderStatus.textContent = eraserSelected
                ? "Eraser selected. Tap a block to remove it."
                : blockNames[selectedBlock] + " selected. Tap a tile to place it.";
        });

        builderReset.addEventListener("click", () => {
            setStarterWorld();
            renderWorld();
            selectedBlock = "grass";
            eraserSelected = false;
            updateTools();
            builderStatus.textContent = "World reset. Go make something awesome!";
        });

        setStarterWorld();
        renderWorld();
        updateTools();
    }

    /* ========================================
       SLIME BLASTER ARCADE GAME
    ======================================== */

    const blasterCanvas = document.getElementById("blaster-canvas");
    const blasterContext = blasterCanvas && blasterCanvas.getContext("2d");
    const blasterStart = document.getElementById("blaster-start");
    const blasterTime = document.getElementById("blaster-time");
    const blasterScore = document.getElementById("blaster-score");
    const blasterBest = document.getElementById("blaster-best");
    const blasterStatus = document.getElementById("blaster-status");

    if (blasterCanvas && blasterContext && blasterStart && blasterTime && blasterScore && blasterBest && blasterStatus) {
        const arenaWidth = blasterCanvas.width;
        const arenaHeight = blasterCanvas.height;
        const targetSize = 42;
        const roundLength = 30;
        const targets = [];
        const sparks = [];
        let running = false;
        let score = 0;
        let bestScore = 0;
        let secondsLeft = roundLength;
        let previousTime = 0;
        let animationFrame = 0;
        const aim = { x: arenaWidth / 2, y: arenaHeight / 2 };
        const slimeColors = ["#54db83", "#70e67b", "#9ae94f", "#48d8b8", "#86db65"];

        function resetTargets() {
            targets.length = 0;
            for (let index = 0; index < 5; index++) {
                targets.push({
                    x: 52 + index * 138,
                    y: 80 + Math.random() * 145,
                    dx: (1.3 + Math.random() * 1.5) * (index % 2 ? -1 : 1),
                    dy: .55 + Math.random() * .65,
                    color: slimeColors[index]
                });
            }
        }

        function drawSlime(target) {
            const x = Math.round(target.x);
            const y = Math.round(target.y);
            blasterContext.fillStyle = "rgba(12, 24, 43, .22)";
            blasterContext.fillRect(x + 5, y + 34, 34, 7);
            blasterContext.fillStyle = target.color;
            blasterContext.fillRect(x + 4, y + 10, 34, 27);
            blasterContext.fillRect(x + 10, y + 4, 22, 8);
            blasterContext.fillRect(x, y + 17, 5, 16);
            blasterContext.fillRect(x + 37, y + 17, 5, 16);
            blasterContext.fillStyle = "rgba(255,255,255,.3)";
            blasterContext.fillRect(x + 7, y + 13, 5, 8);
            blasterContext.fillStyle = "#18364a";
            blasterContext.fillRect(x + 11, y + 20, 5, 7);
            blasterContext.fillRect(x + 27, y + 20, 5, 7);
            blasterContext.fillRect(x + 17, y + 30, 9, 3);
        }

        function drawArena(showReady = true) {
            const sky = blasterContext.createLinearGradient(0, 0, 0, arenaHeight);
            sky.addColorStop(0, "#152445");
            sky.addColorStop(.72, "#315273");
            sky.addColorStop(1, "#7294a0");
            blasterContext.fillStyle = sky;
            blasterContext.fillRect(0, 0, arenaWidth, arenaHeight);

            blasterContext.fillStyle = "rgba(213, 238, 255, .8)";
            for (let index = 0; index < 34; index++) {
                const x = (index * 137 + 41) % arenaWidth;
                const y = (index * 67 + 23) % 205;
                blasterContext.fillRect(x, y, index % 4 === 0 ? 3 : 2, index % 4 === 0 ? 3 : 2);
            }

            blasterContext.fillStyle = "#405c68";
            blasterContext.beginPath();
            blasterContext.moveTo(0, 289);
            for (let x = 0; x <= arenaWidth; x += 100) {
                blasterContext.lineTo(x + 50, 215 + Math.sin(x * .019) * 13);
                blasterContext.lineTo(x + 100, 289);
            }
            blasterContext.lineTo(arenaWidth, 310);
            blasterContext.lineTo(0, 310);
            blasterContext.closePath();
            blasterContext.fill();

            blasterContext.fillStyle = "#4d925b";
            blasterContext.fillRect(0, 309, arenaWidth, 10);
            blasterContext.fillStyle = "#72563f";
            blasterContext.fillRect(0, 319, arenaWidth, 41);
            blasterContext.fillStyle = "rgba(230, 195, 146, .15)";
            for (let x = 12; x < arenaWidth; x += 46) {
                blasterContext.fillRect(x, 330 + (x % 3) * 5, 17, 7);
            }

            targets.forEach(drawSlime);

            sparks.forEach(spark => {
                blasterContext.globalAlpha = Math.max(0, spark.life / 18);
                blasterContext.fillStyle = spark.color;
                blasterContext.fillRect(spark.x, spark.y, 5, 5);
            });
            blasterContext.globalAlpha = 1;

            if (running) {
                blasterContext.strokeStyle = "rgba(240, 255, 255, .95)";
                blasterContext.lineWidth = 2;
                blasterContext.beginPath();
                blasterContext.arc(aim.x, aim.y, 12, 0, Math.PI * 2);
                blasterContext.moveTo(aim.x - 19, aim.y);
                blasterContext.lineTo(aim.x - 7, aim.y);
                blasterContext.moveTo(aim.x + 7, aim.y);
                blasterContext.lineTo(aim.x + 19, aim.y);
                blasterContext.moveTo(aim.x, aim.y - 19);
                blasterContext.lineTo(aim.x, aim.y - 7);
                blasterContext.moveTo(aim.x, aim.y + 7);
                blasterContext.lineTo(aim.x, aim.y + 19);
                blasterContext.stroke();
            } else if (showReady) {
                blasterContext.fillStyle = "rgba(7, 18, 35, .58)";
                blasterContext.fillRect(0, 0, arenaWidth, arenaHeight);
                blasterContext.textAlign = "center";
                blasterContext.fillStyle = "#ffffff";
                blasterContext.font = "900 29px Inter, sans-serif";
                blasterContext.fillText("READY TO BLAST?", arenaWidth / 2, 157);
                blasterContext.fillStyle = "#c8f7dd";
                blasterContext.font = "600 15px Inter, sans-serif";
                blasterContext.fillText("Pop the bouncy slimes before time runs out", arenaWidth / 2, 187);
                blasterContext.textAlign = "start";
            }
        }

        function finishRound() {
            running = false;
            window.cancelAnimationFrame(animationFrame);
            const newBest = score > bestScore;
            bestScore = Math.max(bestScore, score);
            blasterBest.textContent = String(bestScore);
            blasterStart.textContent = "Play again ↻";
            blasterStatus.textContent = "Time! You popped " + score + " slimes. " +
                (newBest ? "New best!" : "Try to beat your best!");
            drawArena(false);
            blasterContext.fillStyle = "rgba(7, 18, 35, .55)";
            blasterContext.fillRect(0, 0, arenaWidth, arenaHeight);
            blasterContext.textAlign = "center";
            blasterContext.fillStyle = "#ffffff";
            blasterContext.font = "900 38px Inter, sans-serif";
            blasterContext.fillText("TIME!", arenaWidth / 2, 155);
            blasterContext.fillStyle = "#c8f7dd";
            blasterContext.font = "700 20px Inter, sans-serif";
            blasterContext.fillText(score + (score === 1 ? " SLIME POPPED" : " SLIMES POPPED"), arenaWidth / 2, 191);
            blasterContext.textAlign = "start";
        }

        function shootAt(x, y) {
            if (!running) return;
            aim.x = x;
            aim.y = y;
            const hitIndex = targets.findIndex(target =>
                x >= target.x - 4 &&
                x <= target.x + targetSize + 4 &&
                y >= target.y - 4 &&
                y <= target.y + targetSize
            );

            if (hitIndex === -1) {
                blasterStatus.textContent = "Missed! Lead your shot and try again.";
                return;
            }

            const hit = targets[hitIndex];
            for (let index = 0; index < 10; index++) {
                sparks.push({
                    x: hit.x + Math.random() * targetSize,
                    y: hit.y + Math.random() * targetSize,
                    life: 18,
                    color: hit.color
                });
            }

            score += 1;
            blasterScore.textContent = String(score);
            blasterStatus.textContent = "Nice shot! " + score + (score === 1 ? " slime popped." : " slimes popped.");
            hit.x = 40 + Math.random() * (arenaWidth - targetSize - 80);
            hit.y = 58 + Math.random() * 195;
            hit.dx = (1.3 + Math.random() * 1.5) * (Math.random() < .5 ? -1 : 1);
            hit.dy = .55 + Math.random() * .65;
        }

        function updateGame(timestamp) {
            if (!running) return;
            const delta = Math.min(timestamp - (previousTime || timestamp), 40);
            const frameScale = delta / 16.67;
            previousTime = timestamp;
            secondsLeft = Math.max(0, secondsLeft - delta / 1000);
            blasterTime.textContent = String(Math.ceil(secondsLeft));

            targets.forEach(target => {
                target.x += target.dx * frameScale;
                target.y += target.dy * frameScale;
                if (target.x < 14 || target.x > arenaWidth - targetSize - 14) target.dx *= -1;
                if (target.y < 48 || target.y > 248) target.dy *= -1;
            });

            for (let index = sparks.length - 1; index >= 0; index--) {
                sparks[index].life -= frameScale;
                sparks[index].x += (sparks[index].x % 7 - 3) * frameScale;
                sparks[index].y -= 1.7 * frameScale;
                if (sparks[index].life <= 0) sparks.splice(index, 1);
            }

            drawArena();
            if (secondsLeft <= 0) {
                finishRound();
                return;
            }
            animationFrame = window.requestAnimationFrame(updateGame);
        }

        function startRound() {
            window.cancelAnimationFrame(animationFrame);
            score = 0;
            secondsLeft = roundLength;
            previousTime = 0;
            sparks.length = 0;
            resetTargets();
            running = true;
            blasterScore.textContent = "0";
            blasterTime.textContent = String(roundLength);
            blasterStatus.textContent = "Go! Click or tap the slimes!";
            blasterStart.textContent = "Restart round";
            blasterCanvas.focus();
            animationFrame = window.requestAnimationFrame(updateGame);
        }

        blasterCanvas.addEventListener("pointermove", event => {
            const bounds = blasterCanvas.getBoundingClientRect();
            aim.x = (event.clientX - bounds.left) * arenaWidth / bounds.width;
            aim.y = (event.clientY - bounds.top) * arenaHeight / bounds.height;
        });

        blasterCanvas.addEventListener("pointerdown", event => {
            if (event.button !== 0) return;
            const bounds = blasterCanvas.getBoundingClientRect();
            shootAt(
                (event.clientX - bounds.left) * arenaWidth / bounds.width,
                (event.clientY - bounds.top) * arenaHeight / bounds.height
            );
        });

        blasterCanvas.addEventListener("keydown", event => {
            if (!running) return;
            const step = 24;
            if (event.code === "ArrowLeft") aim.x = Math.max(0, aim.x - step);
            else if (event.code === "ArrowRight") aim.x = Math.min(arenaWidth, aim.x + step);
            else if (event.code === "ArrowUp") aim.y = Math.max(0, aim.y - step);
            else if (event.code === "ArrowDown") aim.y = Math.min(arenaHeight, aim.y + step);
            else if (event.code === "Space" || event.code === "Enter") {
                shootAt(aim.x, aim.y);
            } else {
                return;
            }
            event.preventDefault();
        });

        blasterStart.addEventListener("click", startRound);
        resetTargets();
        drawArena();
    }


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
    const rankSelectionGrid = document.getElementById("rank-selection-grid");
    const rankOrderForm = document.getElementById("rank-order-form");
    const rankOrderSubmit = document.getElementById("rank-order-submit");
    const rankOrderMessage = document.getElementById("rank-order-message");
    const rankPaymentReference = document.getElementById("rank-payment-reference");
    const rankUpiPicker = document.getElementById("upi-app-picker");
    const rankUpiAppGrid = document.getElementById("upi-app-grid");
    const rankUpiSummary = document.getElementById("upi-app-summary");
    const rankUpiClose = document.getElementById("upi-app-close");

    if (
        rankSelectionGrid &&
        rankOrderForm &&
        rankOrderSubmit &&
        rankOrderMessage &&
        rankPaymentReference &&
        rankUpiPicker &&
        rankUpiAppGrid &&
        rankUpiSummary &&
        rankUpiClose
    ) {
        const rankCheckout = document.getElementById("rank-checkout");
        const selectedRankName = document.getElementById("rank-selected-name");
        const selectedRankPrice = document.getElementById("rank-selected-price");
        const rankQRCode = document.getElementById("rank-qr-code");
        const rankQrCanvas = document.getElementById("rank-qr-canvas");
        const rankQrStage = rankQrCanvas.parentElement;
        const rankQrScanline = document.getElementById("rank-qr-scanline");
        const rankQrPlaceholder = document.getElementById("rank-qr-placeholder");
        const rankQrCaption = document.getElementById("rank-qr-caption");
        const rankQrStatus = document.getElementById("rank-qr-status");
        const rankQrContext = rankQrCanvas.getContext("2d");
        const rankUpiAddress = document.getElementById("rank-upi-id");
        const rankPayLink = document.getElementById("rank-pay-link");
        const rankCopyUpi = document.getElementById("rank-copy-upi");
        const qrGridSize = 16;
        const qrTileSize = rankQrCanvas.width / qrGridSize;
        const qrTiles = [];
        let selectedRank = null;
        let upiPickerTimeline = null;
        let qrAnimationFrame = 0;
        let qrBuildTimeline = null;
        let qrSkeletonTimeout = 0;
        let qrLoadListenerAttached = false;

        for (let row = 0; row < qrGridSize; row++) {
            for (let column = 0; column < qrGridSize; column++) {
                const distance = Math.hypot(column - (qrGridSize - 1) / 2, row - (qrGridSize - 1) / 2);
                const scatter = ((row * 31 + column * 17) % 19) / 19;
                qrTiles.push({
                    row,
                    column,
                    order: distance + scatter * 1.6,
                    entrySide: (row + column) % 4
                });
            }
        }

        qrTiles.sort((first, second) => first.order - second.order);

        function getPaymentDetails(rank) {
            return new URLSearchParams({
                pa: CONFIG.upiId,
                pn: "Eternals SMP",
                am: String(rank.price),
                cu: "INR",
                tn: "ETERNALS " + rank.name + " rank"
            });
        }

        function updateUpiAppLinks(rank) {
            const paymentQuery = getPaymentDetails(rank).toString();
            const isAndroid = /Android/i.test(navigator.userAgent);
            rankUpiSummary.textContent = rank.name + " rank · ₹" + rank.price + " exact amount";

            rankUpiAppGrid.querySelectorAll(".upi-app-option").forEach(option => {
                const packageName = option.dataset.packageName;
                const action = option.querySelector(".upi-app-action");
                if (isAndroid && packageName) {
                    const fallbackUrl = encodeURIComponent(option.dataset.websiteUrl);
                    option.href = "intent://pay?" + paymentQuery +
                        "#Intent;scheme=upi;package=" + packageName +
                        ";S.browser_fallback_url=" + fallbackUrl + ";end";
                    option.removeAttribute("target");
                    option.removeAttribute("rel");
                    action.textContent = "Open app to pay";
                } else if (isAndroid) {
                    const fallbackUrl = encodeURIComponent(option.dataset.websiteUrl);
                    option.href = "intent://pay?" + paymentQuery +
                        "#Intent;scheme=upi;S.browser_fallback_url=" + fallbackUrl + ";end";
                    option.removeAttribute("target");
                    option.removeAttribute("rel");
                    action.textContent = "Open available UPI app";
                } else {
                    option.href = option.dataset.websiteUrl;
                    option.target = "_blank";
                    option.rel = "noopener noreferrer";
                    action.textContent = option.dataset.appId === "other"
                        ? "Browse UPI apps"
                        : "Open official website";
                }
                option.setAttribute("aria-label", isAndroid
                    ? "Pay for " + rank.name + " rank with " + option.dataset.appName
                    : option.dataset.appId === "other"
                        ? "Browse UPI apps"
                        : "Open " + option.dataset.appName + " website");
            });
        }

        CONFIG.upiApps.forEach(app => {
            const option = document.createElement("a");
            option.className = "upi-app-option";
            option.href = "upi://pay";
            option.dataset.appName = app.name;
            option.dataset.appId = app.id;
            option.dataset.websiteUrl = app.website;
            if (app.packageName) {
                option.dataset.packageName = app.packageName;
            }

            const icon = document.createElement("span");
            icon.className = "upi-app-icon upi-app-icon-" + app.id;
            icon.setAttribute("aria-hidden", "true");
            icon.textContent = app.mark;

            const label = document.createElement("span");
            label.className = "upi-app-label";

            const name = document.createElement("strong");
            name.textContent = app.name;

            const action = document.createElement("small");
            action.className = "upi-app-action";
            action.textContent = "Continue to payment";

            label.append(name, action);

            const arrow = document.createElement("span");
            arrow.className = "upi-app-arrow";
            arrow.setAttribute("aria-hidden", "true");
            arrow.textContent = "↗";

            option.append(icon, label, arrow);
            rankUpiAppGrid.appendChild(option);
        });

        function openUpiAppPicker() {
            if (!rankUpiPicker.hidden) return;

            rankUpiPicker.hidden = false;
            rankPayLink.setAttribute("aria-expanded", "true");

            if (
                typeof gsap !== "undefined" &&
                typeof gsap.fromTo === "function" &&
                !window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ) {
                upiPickerTimeline = gsap.fromTo(rankUpiPicker, {
                    autoAlpha: 0,
                    y: 10,
                    scale: .98
                }, {
                    autoAlpha: 1,
                    y: 0,
                    scale: 1,
                    duration: .24,
                    ease: "power2.out",
                    onComplete: () => {
                        upiPickerTimeline = null;
                        gsap.set(rankUpiPicker, { clearProps: "opacity,visibility,transform" });
                    }
                });
            }
        }

        function closeUpiAppPicker() {
            if (rankUpiPicker.hidden) return;

            rankPayLink.setAttribute("aria-expanded", "false");
            if (upiPickerTimeline) {
                upiPickerTimeline.kill();
                upiPickerTimeline = null;
            }

            if (
                typeof gsap !== "undefined" &&
                typeof gsap.to === "function" &&
                !window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ) {
                upiPickerTimeline = gsap.to(rankUpiPicker, {
                    autoAlpha: 0,
                    y: 8,
                    scale: .98,
                    duration: .16,
                    ease: "power1.in",
                    onComplete: () => {
                        rankUpiPicker.hidden = true;
                        upiPickerTimeline = null;
                        gsap.set(rankUpiPicker, { clearProps: "opacity,visibility,transform" });
                        rankPayLink.focus();
                    }
                });
            } else {
                rankUpiPicker.hidden = true;
                rankPayLink.focus();
            }
        }

        function showQrLoadError() {
            rankQrCanvas.hidden = true;
            rankQrPlaceholder.hidden = false;
            rankQrPlaceholder.textContent = "QR could not load. Use the UPI app button instead.";
            rankQrCaption.hidden = true;
            rankQrStatus.textContent = "The QR image could not be loaded.";
        }

        function drawQrSkeleton() {
            rankQrContext.clearRect(0, 0, rankQrCanvas.width, rankQrCanvas.height);
            rankQrContext.fillStyle = "#101720";
            rankQrContext.fillRect(0, 0, rankQrCanvas.width, rankQrCanvas.height);

            for (let row = 0; row < qrGridSize; row++) {
                for (let column = 0; column < qrGridSize; column++) {
                    const x = column * qrTileSize;
                    const y = row * qrTileSize;
                    const shade = ((row * 7 + column * 13) % 4) * .025;
                    const inset = 5 + ((row + column) % 3);

                    rankQrContext.fillStyle = "rgba(113, 153, 177, " + (.08 + shade) + ")";
                    rankQrContext.fillRect(
                        x + inset,
                        y + inset,
                        qrTileSize - inset * 2,
                        qrTileSize - inset * 2
                    );
                    rankQrContext.strokeStyle = "rgba(115, 199, 229, .18)";
                    rankQrContext.lineWidth = 1;
                    rankQrContext.strokeRect(
                        x + inset + .5,
                        y + inset + .5,
                        qrTileSize - inset * 2 - 1,
                        qrTileSize - inset * 2 - 1
                    );
                }
            }
        }

        function startQrAssembly() {
            if (!selectedRank || rankQrCanvas.hidden) return;

            rankQrCaption.textContent = "QR cubes are flying in from all sides... wait until it finishes.";
            rankQrCanvas.setAttribute(
                "aria-label",
                "Building UPI payment QR for " + selectedRank.name + " rank, ₹" + selectedRank.price
            );
            rankQrCanvas.dataset.animationState = "building";
            rankQrStatus.textContent = "Building the " + selectedRank.name + " payment QR. Wait for the animation to finish before scanning.";

            const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            const duration = 2100;
            const travelDuration = 460;
            const entryDirections = [
                { x: -1, y: 0 },
                { x: 0, y: 1 },
                { x: 1, y: 0 },
                { x: 0, y: -1 }
            ];

            function drawQrProgress(progress) {
                const elapsed = progress * duration;
                const sourceTileWidth = rankQRCode.naturalWidth / qrGridSize;
                const sourceTileHeight = rankQRCode.naturalHeight / qrGridSize;

                rankQrContext.clearRect(0, 0, rankQrCanvas.width, rankQrCanvas.height);
                rankQrContext.fillStyle = "#111116";
                rankQrContext.fillRect(0, 0, rankQrCanvas.width, rankQrCanvas.height);

                for (let index = 0; index < qrTiles.length; index++) {
                    const tile = qrTiles[index];
                    const delay = (duration - travelDuration) * index / (qrTiles.length - 1);
                    const tileProgress = Math.min((elapsed - delay) / travelDuration, 1);
                    if (tileProgress <= 0) continue;

                    const easedProgress = 1 - Math.pow(1 - tileProgress, 3);
                    const direction = entryDirections[tile.entrySide];
                    const x = tile.column * qrTileSize;
                    const y = tile.row * qrTileSize;
                    const travelDistance = rankQrCanvas.width + qrTileSize;
                    const drawX = x + direction.x * travelDistance * (1 - easedProgress);
                    const drawY = y + direction.y * travelDistance * (1 - easedProgress);
                    const scale = .78 + easedProgress * .22;
                    const cubeDepth = (1 - easedProgress) * 5;

                    rankQrContext.save();
                    rankQrContext.translate(drawX + qrTileSize / 2, drawY + qrTileSize / 2);
                    rankQrContext.scale(scale, scale);
                    rankQrContext.shadowColor = "#52d6ff";
                    rankQrContext.shadowBlur = (1 - easedProgress) * 12;
                    rankQrContext.fillStyle = "#1389b8";
                    rankQrContext.fillRect(
                        -qrTileSize / 2 + cubeDepth,
                        -qrTileSize / 2 + cubeDepth,
                        qrTileSize,
                        qrTileSize
                    );
                    rankQrContext.shadowBlur = 0;
                    rankQrContext.drawImage(
                        rankQRCode,
                        tile.column * sourceTileWidth,
                        tile.row * sourceTileHeight,
                        sourceTileWidth,
                        sourceTileHeight,
                        -qrTileSize / 2,
                        -qrTileSize / 2,
                        qrTileSize,
                        qrTileSize
                    );
                    if (easedProgress < 1) {
                        rankQrContext.fillStyle = "rgba(125, 232, 255, " + (1 - easedProgress) * .85 + ")";
                        rankQrContext.fillRect(-qrTileSize / 2, -qrTileSize / 2, qrTileSize, 3);
                        rankQrContext.fillRect(-qrTileSize / 2, -qrTileSize / 2, 3, qrTileSize);
                    }
                    rankQrContext.restore();
                }
            }

            function finishQrAnimation() {
                rankQrContext.clearRect(0, 0, rankQrCanvas.width, rankQrCanvas.height);
                rankQrContext.drawImage(rankQRCode, 0, 0, rankQrCanvas.width, rankQrCanvas.height);
                rankQrCanvas.dataset.animationState = "ready";
                rankQrCanvas.setAttribute(
                    "aria-label",
                    "UPI payment QR for " + selectedRank.name + " rank, ₹" + selectedRank.price
                );
                rankQrCaption.textContent = "QR ready. Scan it, then enter the exact amount shown above.";
                rankQrStatus.textContent = selectedRank.name + " rank QR is ready to scan.";
                rankQrScanline.hidden = true;
                qrAnimationFrame = 0;

                if (typeof gsap !== "undefined") {
                    gsap.set(rankQrCanvas, { clearProps: "clipPath,transform,opacity" });
                    gsap.set(rankQrScanline, { clearProps: "transform,opacity" });
                }

                qrBuildTimeline = null;
            }

            if (prefersReducedMotion) {
                drawQrProgress(1);
                finishQrAnimation();
                return;
            }

            if (typeof gsap !== "undefined" && typeof gsap.timeline === "function") {
                const progress = { value: 0 };
                const timeline = gsap.timeline({ onComplete: finishQrAnimation });
                qrBuildTimeline = timeline;

                timeline.to(progress, {
                    value: 1,
                    duration: duration / 1000,
                    ease: "power2.out",
                    onUpdate: () => drawQrProgress(progress.value)
                }, 0);
                timeline.fromTo(rankQrCanvas, {
                    clipPath: "inset(0 100% 0 0)",
                    scale: .94,
                    opacity: .18
                }, {
                    clipPath: "inset(0 0% 0 0)",
                    scale: 1,
                    opacity: 1,
                    duration: duration / 1000,
                    ease: "power2.out"
                }, 0);

                rankQrScanline.hidden = false;
                timeline.fromTo(rankQrScanline, {
                    y: -4,
                    opacity: 0
                }, {
                    y: rankQrStage.clientHeight - 2,
                    opacity: 1,
                    duration: 1.75,
                    ease: "power1.inOut"
                }, 0);
                timeline.to(rankQrScanline, {
                    opacity: 0,
                    duration: .35,
                    ease: "power1.out"
                }, 1.75);
                return;
            }

            rankQrScanline.hidden = true;
            let startTime;

            function drawQrFrame(timestamp) {
                if (startTime === undefined) startTime = timestamp;
                const progress = Math.min((timestamp - startTime) / duration, 1);
                drawQrProgress(progress);

                if (progress < 1) {
                    qrAnimationFrame = window.requestAnimationFrame(drawQrFrame);
                } else {
                    finishQrAnimation();
                }
            }

            qrAnimationFrame = window.requestAnimationFrame(drawQrFrame);
        }

        function animateRankQr() {
            if (!selectedRank) return;

            window.cancelAnimationFrame(qrAnimationFrame);
            window.clearTimeout(qrSkeletonTimeout);
            if (qrBuildTimeline) {
                qrBuildTimeline.kill();
                qrBuildTimeline = null;
            }
            if (typeof gsap !== "undefined") {
                gsap.set(rankQrCanvas, { clearProps: "clipPath,transform,opacity" });
                gsap.set(rankQrScanline, { clearProps: "transform,opacity" });
            }
            rankQrScanline.hidden = true;

            if (!rankQRCode.complete) {
                rankQrCanvas.hidden = true;
                rankQrPlaceholder.hidden = false;
                rankQrPlaceholder.textContent = "Loading your payment QR...";
                rankQrCaption.hidden = true;

                if (!qrLoadListenerAttached) {
                    qrLoadListenerAttached = true;
                    rankQRCode.addEventListener("load", () => {
                        qrLoadListenerAttached = false;
                        animateRankQr();
                    }, { once: true });
                    rankQRCode.addEventListener("error", () => {
                        qrLoadListenerAttached = false;
                        showQrLoadError();
                    }, { once: true });
                }
                return;
            }

            if (!rankQRCode.naturalWidth || !rankQrContext) {
                showQrLoadError();
                return;
            }

            rankQrCanvas.hidden = false;
            rankQrPlaceholder.hidden = true;
            rankQrCaption.hidden = false;
            rankQrCanvas.dataset.animationState = "skeleton";
            rankQrCanvas.setAttribute("aria-label", "Payment QR loading skeleton");
            rankQrCaption.textContent = "Preparing the QR blocks...";
            rankQrStatus.textContent = "Preparing the payment QR.";
            drawQrSkeleton();
            qrSkeletonTimeout = window.setTimeout(() => {
                qrSkeletonTimeout = 0;
                startQrAssembly();
            }, 420);
        }

        function selectRank(rank) {
            if (!rankUpiPicker.hidden) {
                closeUpiAppPicker();
            }

            selectedRank = rank;
            rankCheckout.hidden = false;
            selectedRankName.textContent = rank.name;
            selectedRankPrice.textContent = "₹" + rank.price;
            rankUpiAddress.textContent = CONFIG.upiId.replace(/^[^@]+/, "••••••••");

            const paymentDetails = getPaymentDetails(rank);
            rankPayLink.href = "upi://pay?" + paymentDetails.toString();
            updateUpiAppLinks(rank);

            rankSelectionGrid.querySelectorAll("[data-rank-id]").forEach(card => {
                const isSelected = card.dataset.rankId === rank.id;
                card.classList.toggle("selected", isSelected);
                card.setAttribute("aria-pressed", String(isSelected));
            });

            if (!rankQRCode.hasAttribute("src")) {
                rankQRCode.src = CONFIG.paymentQr;
            }
            animateRankQr();
        }

        CONFIG.ranks.forEach(rank => {
            const card = document.createElement("button");
            card.className = "rank-option";
            card.type = "button";
            card.dataset.rankId = rank.id;
            card.setAttribute("aria-pressed", "false");

            const label = document.createElement("span");
            label.className = "rank-option-label";
            label.textContent = "ETERNALS SMP RANK";

            const name = document.createElement("strong");
            name.className = "rank-option-name";
            name.textContent = rank.name;

            const price = document.createElement("span");
            price.className = "rank-option-price";
            price.textContent = "₹" + rank.price;

            const choose = document.createElement("span");
            choose.className = "rank-option-choose";
            choose.textContent = "Select rank →";

            card.append(label, name, price, choose);
            card.addEventListener("click", () => selectRank(rank));
            rankSelectionGrid.appendChild(card);
        });

        rankPayLink.addEventListener("click", event => {
            event.preventDefault();
            if (rankUpiPicker.hidden) {
                openUpiAppPicker();
            } else {
                closeUpiAppPicker();
            }
        });

        rankUpiClose.addEventListener("click", closeUpiAppPicker);

        document.addEventListener("keydown", event => {
            if (event.key === "Escape" && !rankUpiPicker.hidden) {
                closeUpiAppPicker();
            }
        });

        rankCopyUpi.addEventListener("click", async () => {
            try {
                await copyText(CONFIG.upiId);
                showToast("✓ UPI ID copied!");
            } catch {
                showToast("Could not copy. Scan the QR or use the UPI app button.");
            }
        });

        rankOrderForm.addEventListener("submit", async event => {
            event.preventDefault();
            if (!rankOrderForm.reportValidity() || !selectedRank) return;

            rankOrderSubmit.disabled = true;
            rankOrderSubmit.textContent = "Sending request...";
            rankOrderMessage.textContent = "";
            rankOrderMessage.classList.remove("error");

            try {
                const formData = Object.fromEntries(new FormData(rankOrderForm).entries());
                const response = await fetch(
                    "https://formsubmit.co/ajax/" + applicationEmail,
                    {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json",
                            Accept: "application/json"
                        },
                        body: JSON.stringify({
                            ...formData,
                            rank: selectedRank.name,
                            amount_inr: "₹" + selectedRank.price,
                            _subject: "New Eternals SMP rank payment verification request",
                            _url: window.location.href
                        })
                    }
                );
                const result = await response.json().catch(() => ({}));

                if (!response.ok || (result.success !== true && result.success !== "true")) {
                    throw new Error(
                        response.status === 403
                            ? "FormSubmit activation is needed. Check the owner inbox, activate the email, then try again."
                            : result.message || "The request could not be sent. Please try again."
                    );
                }

                rankOrderForm.reset();
                rankPaymentReference.value = "";
                rankOrderMessage.textContent =
                    "Request sent. Payment is NOT verified yet; the owner will check it before granting your rank.";
            } catch (error) {
                console.error("Rank verification request could not be sent:", error);
                rankOrderMessage.textContent = error instanceof TypeError
                    ? "Could not connect to the request service. Check your internet connection and try again."
                    : error.message;
                rankOrderMessage.classList.add("error");
            } finally {
                rankOrderSubmit.disabled = false;
                rankOrderSubmit.textContent = "Submit for verification →";
            }
        });
    }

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

    const lenis = typeof Lenis === "function"
        ? new Lenis({
            autoRaf: true,
            lerp: .1,
            respectReducedMotion: true,
            stopInertiaOnNavigate: true
        })
        : null;

    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", event => {
            const targetID = link.getAttribute("href");
            if (!targetID || targetID === "#") return;

            const target = document.getElementById(decodeURIComponent(targetID.slice(1)));
            if (!target) return;

            event.preventDefault();
            const marginTop = parseFloat(window.getComputedStyle(target).scrollMarginTop) || 0;
            const targetTop = target.getBoundingClientRect().top + window.scrollY - marginTop;

            if (lenis) {
                lenis.scrollTo(targetTop);
            } else {
                const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
                    ? "auto"
                    : "smooth";
                window.scrollTo({ top: targetTop, behavior });
            }

            if (window.location.hash !== targetID) {
                window.history.pushState(null, "", targetID);
            }
        });
    });

    const buttonEffectTimelines = new WeakMap();

    document.addEventListener("click", event => {
        const button = event.target instanceof Element
            ? event.target.closest(".button, .rank-option, .upi-app-option")
            : null;

        if (
            !button ||
            button.hasAttribute("disabled") ||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
            typeof gsap === "undefined" ||
            typeof gsap.timeline !== "function"
        ) {
            return;
        }

        const previousTimeline = buttonEffectTimelines.get(button);
        if (previousTimeline) previousTimeline.kill();
        const previousEffect = button.querySelector(".button-click-fx");
        if (previousEffect) previousEffect.remove();

        const effect = document.createElement("span");
        effect.className = "button-click-fx";
        effect.setAttribute("aria-hidden", "true");
        button.appendChild(effect);

        let timeline;
        const cleanup = () => {
            effect.remove();
            if (buttonEffectTimelines.get(button) === timeline) {
                buttonEffectTimelines.delete(button);
            }
        };

        if (button.id === "rank-pay-link" || button.classList.contains("upi-app-option")) {
            const rocket = document.createElement("span");
            rocket.className = "button-click-rocket";
            rocket.style.left = "8px";
            rocket.style.top = Math.max(2, button.clientHeight / 2 - 12) + "px";

            const rocketIcon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
            rocketIcon.setAttribute("viewBox", "0 0 24 24");
            rocketIcon.setAttribute("aria-hidden", "true");
            const rocketOutline = document.createElementNS("http://www.w3.org/2000/svg", "path");
            rocketOutline.setAttribute("d", "M22 12c-3.5-4-8-5.5-13-3L4 12l5 3c5 2.5 9 .5 13-3Z");
            const rocketWindow = document.createElementNS("http://www.w3.org/2000/svg", "circle");
            rocketWindow.setAttribute("cx", "15");
            rocketWindow.setAttribute("cy", "11");
            rocketWindow.setAttribute("r", "1.5");
            const rocketFin = document.createElementNS("http://www.w3.org/2000/svg", "path");
            rocketFin.setAttribute("d", "m8 10-3-3H3l1 5m4 2-3 3H3l1-5");
            rocketIcon.append(rocketOutline, rocketWindow, rocketFin);
            rocket.appendChild(rocketIcon);
            effect.appendChild(rocket);

            timeline = gsap.timeline({ onComplete: cleanup });
            timeline.fromTo(rocket, {
                x: 0,
                scale: .85,
                opacity: .2
            }, {
                x: Math.max(32, button.clientWidth - 40),
                scale: 1,
                opacity: .95,
                duration: 1.05,
                ease: "power1.inOut"
            }).to(rocket, {
                opacity: 0,
                duration: .3,
                ease: "none"
            });
        } else {
            const blocks = [];
            const blockPositions = [
                { x: 0, y: 7 },
                { x: 9, y: 7 },
                { x: 18, y: 7 },
                { x: 9, y: -2 }
            ];
            const left = Math.max(8, button.clientWidth - 38);
            const top = Math.max(5, button.clientHeight / 2 - 5);

            blockPositions.forEach(position => {
                const block = document.createElement("span");
                block.className = "button-click-block";
                block.style.left = left + position.x + "px";
                block.style.top = top + position.y + "px";
                effect.appendChild(block);
                blocks.push(block);
            });

            timeline = gsap.timeline({ onComplete: cleanup });
            timeline.from(blocks, {
                y: 12,
                scale: .35,
                rotation: -18,
                opacity: 0,
                duration: .2,
                stagger: .07,
                ease: "back.out(2)"
            }).to(blocks, {
                y: -12,
                opacity: 0,
                duration: .22,
                stagger: .03,
                ease: "power1.in"
            }, "+=.12");
        }

        buttonEffectTimelines.set(button, timeline);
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

            if (lenis) {
                lenis.scrollTo(0);
            } else {
                const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
                    ? "auto"
                    : "smooth";
                window.scrollTo({ top: 0, behavior });
            }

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

            card.addEventListener("click", () => openProfile(player, card, "PLAYER"));


            // Animate newly generated card

            requestAnimationFrame(() => {

                card.classList.add("visible");

            });

        });

    }

    const profileModal = document.getElementById("profile-modal");
    const profileClose = document.getElementById("profile-close");
    let activePlayerCard = null;

    function openProfile(profile, card, category) {

        if (!profileModal) return;

        const profileImage = document.getElementById("profile-image");

        profileImage.onerror = () => {
            profileImage.onerror = null;
            profileImage.src = playerFallbackImage(profile.name);
        };
        const modalContent = profileModal.querySelector(".profile-modal-content");
        const hasFullSkin = Boolean(profile.skin);
        modalContent.classList.toggle("profile-full-skin", hasFullSkin);
        profileImage.src = hasFullSkin ? profile.skin : profile.image;
        profileImage.alt = profile.name + " avatar";
        document.getElementById("profile-eyebrow").textContent = "ETERNALS SMP " + category;
        document.getElementById("profile-name").textContent = profile.name;
        document.getElementById("profile-role").textContent = profile.role;
        document.getElementById("profile-about").textContent = profile.about;
        document.getElementById("profile-specialty").textContent = profile.specialty;
        document.getElementById("profile-playstyle").textContent = profile.playstyle;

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

            const card = document.createElement("button");

            card.className = "staff-card";
            card.type = "button";
            card.setAttribute("aria-haspopup", "dialog");
            card.setAttribute("aria-controls", "profile-modal");
            card.setAttribute("aria-label", "View " + member.name + "'s staff details");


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
            card.addEventListener("click", () => openProfile(member, card, "STAFF"));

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
            : width < 600 ? 20 : 36;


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


        if (!reducedMotion) {
            requestAnimationFrame(animateParticles);
        }

    }


    resizeCanvas();

    if (!reducedMotion) {
        animateParticles();
    }


    window.addEventListener("resize", resizeCanvas);


    /* ========================================
       18. FINISHED
    ======================================== */

    console.log(
        "%c ETERNALS SMP WEBSITE LOADED ",
        "background:#079de8;color:white;font-size:16px;padding:10px;"
    );

});


