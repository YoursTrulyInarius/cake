const magicField = document.getElementById("magicField");
        const embers = document.getElementById("embers");
        const burstField = document.getElementById("burstField");
        const candles = [...document.querySelectorAll(".candle")];
        const blowButton = document.getElementById("blowButton");
        const relightButton = document.getElementById("relightButton");
        const wish = document.getElementById("wish");
        const closeWish = document.getElementById("closeWish");
        const world = document.querySelector(".world");
        const openGrimoire = document.getElementById("openGrimoire");
        const closeGrimoire = document.getElementById("closeGrimoire");
        const party = document.getElementById("party");
        const closeParty = document.getElementById("closeParty");
        let grimoireTimeline;
        let partyTimer;

        function randomBetween(min, max) {
            return Math.random() * (max - min) + min;
        }

        function createAmbientMagic() {
            for (let i = 0; i < 42; i++) {
                const mote = document.createElement("i");
                mote.className = "magic-mote";
                mote.style.left = randomBetween(0, 100) + "%";
                mote.style.setProperty("--duration", randomBetween(9, 19) + "s");
                mote.style.setProperty("--delay", randomBetween(-18, 0) + "s");
                mote.style.setProperty("--drift", randomBetween(-90, 90) + "px");
                magicField.appendChild(mote);
            }

            for (let i = 0; i < 24; i++) {
                const ember = document.createElement("i");
                ember.className = "ember";
                ember.style.left = randomBetween(0, 100) + "%";
                ember.style.setProperty("--duration", randomBetween(7, 16) + "s");
                ember.style.setProperty("--delay", randomBetween(-15, 0) + "s");
                ember.style.setProperty("--drift", randomBetween(-55, 55) + "px");
                embers.appendChild(ember);
            }
        }

        function createBurst() {
            const centerX = window.innerWidth / 2;
            const centerY = window.innerHeight * .53;

            for (let i = 0; i < 86; i++) {
                const particle = document.createElement("i");
                const angle = (Math.PI * 2 * i) / 86 + randomBetween(-.08, .08);
                const distance = randomBetween(80, 310);
                particle.className = "burst";
                particle.style.setProperty("--x", centerX + "px");
                particle.style.setProperty("--y", centerY + "px");
                particle.style.setProperty("--tx", Math.cos(angle) * distance + "px");
                particle.style.setProperty("--ty", Math.sin(angle) * distance + "px");
                particle.style.animationDelay = randomBetween(0, .18) + "s";
                burstField.appendChild(particle);
                setTimeout(() => particle.remove(), 1200);
            }
        }

        function setCandles(lit) {
            candles.forEach((candle, index) => {
                setTimeout(() => candle.classList.toggle("blown", !lit), lit ? index * 55 : index * 90);
            });

            blowButton.disabled = !lit;
            relightButton.disabled = lit;

            if (!lit) {
                createBurst();
                setTimeout(() => wish.classList.add("show"), 700);
            } else {
                wish.classList.remove("show");
            }
        }

        blowButton.addEventListener("click", () => setCandles(false));
        relightButton.addEventListener("click", () => setCandles(true));
        closeWish.addEventListener("click", () => wish.classList.remove("show"));
        wish.addEventListener("click", event => {
            if (event.target === wish) wish.classList.remove("show");
        });

        openGrimoire.addEventListener("click", () => {
            if (world.classList.contains("grimoire-open")) return;
            world.classList.add("grimoire-open");
            openGrimoire.disabled = true;
            closeGrimoire.disabled = true;
            createBurst();

            const closedGrimoire = document.querySelector(".closed-grimoire");
            const bookCover = document.querySelector(".book-cover");
            const bookPages = document.querySelector(".book-pages");
            const grimoireArt = document.querySelector(".grimoire-art");
            const cakeWrap = document.querySelector(".cake-wrap");

            if (window.anime) {
                grimoireTimeline = anime.timeline({
                    easing: "easeInOutCubic",
                    complete: () => {
                        closeGrimoire.disabled = false;
                    }
                })
                    .add({
                        targets: bookCover,
                        rotateY: [0, -168],
                        duration: 1050,
                        easing: "easeInOutQuart"
                    })
                    .add({
                        targets: bookPages,
                        opacity: [0, 1],
                        scaleX: [.72, 1],
                        duration: 560,
                        easing: "easeOutCubic",
                        offset: 420
                    })
                    .add({
                        targets: grimoireArt,
                        opacity: [0, 1],
                        duration: 720,
                        easing: "easeOutCubic",
                        offset: 620
                    })
                    .add({
                        targets: cakeWrap,
                        opacity: [0, 1],
                        translateY: [90, 0],
                        scale: [.76, 1],
                        duration: 900,
                        easing: "easeOutCubic",
                        offset: 500
                    })
                    .add({
                        targets: closedGrimoire,
                        opacity: [1, 0],
                        duration: 420,
                        easing: "easeInCubic",
                        offset: 1120
                    });
            } else {
                closedGrimoire.style.opacity = "0";
                grimoireArt.style.opacity = "1";
                cakeWrap.style.opacity = "1";
                cakeWrap.style.transform = "translateY(0) scale(1)";
                closeGrimoire.disabled = false;
            }

            clearTimeout(partyTimer);
            partyTimer = setTimeout(() => party.classList.add("show"), 1650);
        });

        closeGrimoire.addEventListener("click", () => {
            if (!world.classList.contains("grimoire-open")) return;
            if (!grimoireTimeline) {
                world.classList.remove("grimoire-open");
                document.querySelector(".closed-grimoire").style.opacity = "";
                document.querySelector(".grimoire-art").style.opacity = "";
                document.querySelector(".cake-wrap").style.opacity = "";
                document.querySelector(".cake-wrap").style.transform = "";
                openGrimoire.disabled = false;
                closeGrimoire.disabled = true;
                party.classList.remove("show");
                return;
            }
            closeGrimoire.disabled = true;
            clearTimeout(partyTimer);
            party.classList.remove("show");

            const closedGrimoire = document.querySelector(".closed-grimoire");
            const bookCover = document.querySelector(".book-cover");
            const bookPages = document.querySelector(".book-pages");
            const grimoireArt = document.querySelector(".grimoire-art");
            const cakeWrap = document.querySelector(".cake-wrap");

            anime.timeline({
                easing: "easeInOutCubic",
                complete: () => {
                    world.classList.remove("grimoire-open");
                    closedGrimoire.style.opacity = "";
                    bookCover.style.transform = "";
                    bookPages.style.opacity = "";
                    bookPages.style.transform = "";
                    grimoireArt.style.opacity = "";
                    cakeWrap.style.opacity = "";
                    cakeWrap.style.transform = "";
                    openGrimoire.disabled = false;
                    closeGrimoire.disabled = true;
                }
            })
                .add({
                    targets: cakeWrap,
                    opacity: [1, 0],
                    translateY: [0, 130],
                    scale: [1, .72],
                    duration: 650,
                    easing: "easeInCubic",
                    offset: 0
                })
                .add({
                    targets: closedGrimoire,
                    opacity: [0, 1],
                    duration: 900,
                    easing: "easeInOutCubic",
                    offset: 650
                })
                .add({
                    targets: grimoireArt,
                    opacity: [1, 0],
                    duration: 650,
                    easing: "easeInCubic",
                    offset: 230
                })
                .add({
                    targets: bookPages,
                    opacity: [1, 0],
                    scaleX: [1, .72],
                    duration: 560,
                    easing: "easeInCubic",
                    offset: 520
                })
                .add({
                    targets: bookCover,
                    rotateY: [-168, 0],
                    duration: 1050,
                    easing: "easeInOutQuart",
                    offset: 420
                });
        });

        closeParty.addEventListener("click", () => party.classList.remove("show"));
        party.addEventListener("click", event => {
            if (event.target === party) party.classList.remove("show");
        });

        document.addEventListener("keydown", event => {
            if (event.key === "Escape") {
                wish.classList.remove("show");
                party.classList.remove("show");
            }
        });

        createAmbientMagic();
