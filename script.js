        const burstField = document.getElementById("burstField");
        const candles = [...document.querySelectorAll(".candle")];
        const blowButton = document.getElementById("blowButton");
        const relightButton = document.getElementById("relightButton");
        const wish = document.getElementById("wish");
        const closeWish = document.getElementById("closeWish");
        const world = document.querySelector(".world");
        const openGrimoire = document.getElementById("openGrimoire");
        const closeGrimoire = document.getElementById("closeGrimoire");
        const closedGrimoire = document.querySelector(".closed-grimoire");
        const bookCover = document.querySelector(".book-cover");
        const bookPages = document.querySelector(".book-pages");
        const grimoireArt = document.querySelector(".grimoire-art");
        const cakeWrap = document.querySelector(".cake-wrap");
        const ambientField = document.getElementById("ambientField");
        let currentSequence;

        function randomBetween(min, max) {
            return Math.random() * (max - min) + min;
        }

        function createAmbientParticles() {
            const colors = [
                ["#32c66d", "rgba(50,198,109,.65)"],
                ["#f1c84b", "rgba(241,200,75,.55)"],
                ["#ff2b42", "rgba(255,43,66,.55)"],
                ["#7d5cff", "rgba(125,92,255,.55)"]
            ];

            for (let i = 0; i < 34; i++) {
                const particle = document.createElement("i");
                const color = colors[i % colors.length];
                particle.className = "ambient-particle";
                particle.style.left = randomBetween(0, 100) + "%";
                particle.style.setProperty("--particle-size", randomBetween(2, 5) + "px");
                particle.style.setProperty("--particle-color", color[0]);
                particle.style.setProperty("--particle-glow", color[1]);
                ambientField.appendChild(particle);

                if (window.gsap) {
                    gsap.fromTo(particle,
                        { y: "110vh", x: 0, opacity: 0 },
                        {
                            y: "-15vh",
                            x: randomBetween(-90, 90),
                            opacity: randomBetween(.28, .72),
                            duration: randomBetween(8, 18),
                            delay: randomBetween(-18, 0),
                            repeat: -1,
                            ease: "none"
                        }
                    );
                } else {
                    particle.style.setProperty("--duration", randomBetween(9, 19) + "s");
                    particle.style.setProperty("--delay", randomBetween(-18, 0) + "s");
                    particle.style.setProperty("--drift", randomBetween(-90, 90) + "px");
                    particle.style.animation = "ambient-rise var(--duration) linear infinite";
                    particle.style.animationDelay = "var(--delay)";
                }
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

        function animateElement(target, keyframes, options) {
            if (!target.animate) {
                return Promise.resolve();
            }
            const animation = target.animate(keyframes, {
                duration: 900,
                easing: "cubic-bezier(.2,.8,.2,1)",
                fill: "both",
                ...options
            });
            return animation.finished.catch(() => {});
        }

        function clearCakeTransforms() {
            gsap.set(
                ".cake-top, .cake-middle, .cake-bottom, .cake-filling, .cake-ribbon, .cake-aura, .cake-shine, .candle, .flame",
                { clearProps: "transform,transform-origin" }
            );
        }

        function openWithGsap() {
            gsap.set(".candle", {
                rotation: index => [-8, -4, 0, 4, 8][index]
            });
            currentSequence = gsap.timeline({
                onComplete: () => {
                    gsap.set(grimoireArt, { clearProps: "transform,opacity,filter" });
                    gsap.set(cakeWrap, { clearProps: "transform,opacity" });
                    clearCakeTransforms();
                    grimoireArt.style.animation = "";
                    currentSequence = null;
                    closeGrimoire.disabled = false;
                }
            })
                .to(closedGrimoire, {
                    scale: 1.035,
                    duration: .24,
                    ease: "power2.out"
                })
                .to(closedGrimoire, {
                    opacity: 0,
                    scale: .86,
                    duration: .72,
                    ease: "power3.inOut"
                }, .72)
                .to(bookCover, {
                    rotateY: -174,
                    duration: 1.18,
                    ease: "power3.inOut"
                }, .14)
                .fromTo(bookPages,
                    { opacity: 0, scaleX: .72 },
                    { opacity: 1, scaleX: 1.025, duration: .82, ease: "power3.out" },
                    .48
                )
                .fromTo(grimoireArt,
                    { opacity: 0, scale: .82, filter: "saturate(.8) brightness(.5)" },
                    { opacity: 1, scale: 1.025, filter: "saturate(1.22) brightness(1.08)", duration: 1.05, ease: "power3.out" },
                    .68
                )
                .fromTo(cakeWrap,
                    { opacity: 0, y: 90, scale: .76 },
                    { opacity: 1, y: 0, scale: 1, duration: 1.12, ease: "back.out(1.35)" },
                    .82
                )
                .fromTo(".cake-top, .cake-middle, .cake-bottom",
                    { scaleY: 0, opacity: 0, transformOrigin: "50% 100%" },
                    { scaleY: 1, opacity: 1, duration: .72, stagger: .12, ease: "back.out(1.5)" },
                    .98
                )
                .fromTo(".cake-filling",
                    { scaleX: 0, opacity: 0, transformOrigin: "50% 50%" },
                    { scaleX: 1, opacity: 1, duration: .58, stagger: .1, ease: "back.out(1.6)" },
                    1.12
                )
                .fromTo(".cake-ribbon",
                    { scaleX: 0, opacity: 0, transformOrigin: "50% 50%" },
                    { scaleX: 1, opacity: 1, duration: .62, ease: "back.out(1.7)" },
                    1.18
                )
                .fromTo(".cake-aura, .cake-shine",
                    { scale: .72, opacity: 0, transformOrigin: "50% 50%" },
                    { scale: 1, opacity: 1, duration: .72, stagger: .08, ease: "power3.out" },
                    1.24
                )
                .fromTo(".candle",
                    { scaleY: 0, opacity: 0, transformOrigin: "50% 100%" },
                    { scaleY: 1, opacity: 1, duration: .58, stagger: .07, ease: "back.out(1.7)" },
                    1.34
                )
                .fromTo(".flame",
                    { scale: 0, opacity: 0, transformOrigin: "50% 100%" },
                    { scale: 1, opacity: 1, duration: .42, stagger: .06, ease: "back.out(2)" },
                    1.64
                );
        }

        function closeWithGsap() {
            currentSequence = gsap.timeline({
                onComplete: () => {
                    world.classList.remove("grimoire-open");
                    gsap.set([closedGrimoire, bookCover, bookPages, grimoireArt, cakeWrap], {
                        clearProps: "transform,opacity,filter"
                    });
                    clearCakeTransforms();
                    currentSequence = null;
                    openGrimoire.disabled = false;
                }
            })
                .to(cakeWrap, {
                    opacity: 0,
                    y: 130,
                    scale: .72,
                    duration: .78,
                    ease: "power3.in"
                })
                .to(grimoireArt, {
                    opacity: 0,
                    scale: .86,
                    filter: "saturate(.8) brightness(.45)",
                    duration: .68,
                    ease: "power3.in"
                }, .12)
                .to(bookPages, {
                    opacity: 0,
                    scaleX: .72,
                    duration: .58,
                    ease: "power3.in"
                }, .42)
                .to(bookCover, {
                    rotateY: 0,
                    duration: 1.02,
                    ease: "power3.inOut"
                }, .58)
                .fromTo(closedGrimoire,
                    { opacity: 0, scale: .86 },
                    { opacity: 1, scale: 1, duration: 1, ease: "back.out(1.18)" },
                    .76
                )
                .to(".flame", {
                    scale: 0,
                    opacity: 0,
                    duration: .28,
                    stagger: .04,
                    ease: "power2.in"
                }, .12)
                .to(".candle", {
                    scaleY: 0,
                    opacity: 0,
                    duration: .42,
                    stagger: .05,
                    ease: "power2.in"
                }, .22)
                .to(".cake-top, .cake-middle, .cake-bottom", {
                    scaleY: 0,
                    opacity: 0,
                    duration: .48,
                    stagger: .08,
                    ease: "power2.in"
                }, .34
                )
                .to(".cake-filling", {
                    scaleX: 0,
                    opacity: 0,
                    duration: .38,
                    stagger: .06,
                    ease: "power2.in"
                }, .28
                )
                .to(".cake-ribbon", {
                    scaleX: 0,
                    opacity: 0,
                    duration: .32,
                    ease: "power2.in"
                }, .24
                )
                .to(".cake-aura, .cake-shine", {
                    scale: .72,
                    opacity: 0,
                    duration: .4,
                    stagger: .05,
                    ease: "power2.in"
                }, .18
                );
        }

        async function openTheGrimoire() {
            if (currentSequence || world.classList.contains("grimoire-open")) return;
            currentSequence = "opening";
            openGrimoire.disabled = true;
            closeGrimoire.disabled = true;
            grimoireArt.style.animation = "none";
            world.classList.add("grimoire-open");
            createBurst();

            if (window.gsap) {
                openWithGsap();
                return;
            }

                const sequence = [
                    animateElement(closedGrimoire, [
                        { opacity: 1, transform: "translateX(-50%) scale(1)" },
                        { opacity: 1, transform: "translateX(-50%) scale(1.035)", offset: .2 },
                        { opacity: 0, transform: "translateX(-50%) scale(.94)", offset: .72 },
                        { opacity: 0, transform: "translateX(-50%) scale(.86)" }
                    ], { duration: 1500, easing: "cubic-bezier(.4,0,.2,1)" }),
                    animateElement(bookCover, [
                        { transform: "rotateY(0deg)" },
                        { transform: "rotateY(-168deg)", offset: .76 },
                        { transform: "rotateY(-174deg)" }
                    ], { duration: 1250, easing: "cubic-bezier(.65,0,.35,1)" }),
                    animateElement(bookPages, [
                        { opacity: 0, transform: "scaleX(.72)" },
                        { opacity: 1, transform: "scaleX(1)", offset: .7 },
                        { opacity: 1, transform: "scaleX(1.025)" }
                    ], { duration: 900, delay: 360, easing: "cubic-bezier(.16,1,.3,1)" }),
                    animateElement(grimoireArt, [
                        { opacity: 0, transform: "translateX(-50%) scale(.82)", filter: "saturate(.8) brightness(.5)" },
                        { opacity: 1, transform: "translateX(-50%) scale(1)", filter: "saturate(1.12) brightness(1)", offset: .72 },
                        { opacity: 1, transform: "translateX(-50%) scale(1.025)", filter: "saturate(1.22) brightness(1.08)" }
                    ], { duration: 1100, delay: 620, easing: "cubic-bezier(.16,1,.3,1)" }),
                    animateElement(cakeWrap, [
                        { opacity: 0, transform: "translateY(90px) scale(.76)" },
                        { opacity: 1, transform: "translateY(-12px) scale(1.05)", offset: .72 },
                        { opacity: 1, transform: "translateY(0) scale(1)" }
                    ], { duration: 1100, delay: 740, easing: "cubic-bezier(.16,1,.3,1)" })
                ];

            await Promise.all(sequence);
            grimoireArt.style.animation = "";
            currentSequence = null;
            closeGrimoire.disabled = false;
        }

        async function closeTheGrimoire() {
            if (currentSequence || !world.classList.contains("grimoire-open")) return;
            currentSequence = "closing";
            closeGrimoire.disabled = true;
            grimoireArt.style.animation = "none";

            if (window.gsap) {
                closeWithGsap();
                return;
            }

                const sequence = [
                    animateElement(cakeWrap, [
                        { opacity: 1, transform: "translateY(0) scale(1)" },
                        { opacity: 1, transform: "translateY(-10px) scale(1.04)", offset: .24 },
                        { opacity: 0, transform: "translateY(130px) scale(.72)" }
                    ], { duration: 800, easing: "cubic-bezier(.4,0,.2,1)" }),
                    animateElement(grimoireArt, [
                        { opacity: 1, transform: "translateX(-50%) scale(1)" },
                        { opacity: 0, transform: "translateX(-50%) scale(.86)", filter: "saturate(.8) brightness(.45)" }
                    ], { duration: 720, delay: 120, easing: "cubic-bezier(.4,0,.2,1)" }),
                    animateElement(bookPages, [
                        { opacity: 1, transform: "scaleX(1)" },
                        { opacity: 0, transform: "scaleX(.72)" }
                    ], { duration: 620, delay: 400, easing: "cubic-bezier(.4,0,.2,1)" }),
                    animateElement(bookCover, [
                        { transform: "rotateY(-174deg)" },
                        { transform: "rotateY(0deg)" }
                    ], { duration: 1050, delay: 560, easing: "cubic-bezier(.65,0,.35,1)" }),
                    animateElement(closedGrimoire, [
                        { opacity: 0, transform: "translateX(-50%) scale(.86)" },
                        { opacity: 1, transform: "translateX(-50%) scale(1.035)", offset: .72 },
                        { opacity: 1, transform: "translateX(-50%) scale(1)" }
                    ], { duration: 1100, delay: 750, easing: "cubic-bezier(.16,1,.3,1)" })
                ];

            await Promise.all(sequence);
            world.classList.remove("grimoire-open");
            [closedGrimoire, bookCover, bookPages, grimoireArt, cakeWrap].forEach(element => {
                if (element.getAnimations) {
                    element.getAnimations().forEach(animation => animation.cancel());
                }
            });
            currentSequence = null;
            openGrimoire.disabled = false;
        }

        function setCandles(lit) {
            candles.forEach((candle, index) => {
                setTimeout(() => candle.classList.toggle("blown", !lit), lit ? index * 55 : index * 90);
            });

            blowButton.disabled = !lit;
            relightButton.disabled = lit;

            if (!lit) {
                if (window.gsap) {
                    gsap.timeline()
                        .to(".flame", {
                            scale: 0,
                            opacity: 0,
                            duration: .24,
                            stagger: .08,
                            ease: "power2.in"
                        })
                        .to(".candle", {
                            y: -2,
                            scaleY: .96,
                            duration: .12,
                            stagger: .05,
                            yoyo: true,
                            repeat: 1,
                            ease: "sine.inOut"
                        }, "<")
                        .add(clearCakeTransforms);
                }
                createBurst();
                setTimeout(() => wish.classList.add("show"), 700);
            } else {
                if (window.gsap) {
                    gsap.fromTo(".flame",
                        { scale: 0, opacity: 0 },
                        {
                            scale: 1,
                            opacity: 1,
                            duration: .45,
                            stagger: .07,
                            ease: "back.out(2)",
                            onComplete: clearCakeTransforms
                        }
                    );
                }
                wish.classList.remove("show");
            }
        }

        blowButton.addEventListener("click", () => setCandles(false));
        relightButton.addEventListener("click", () => setCandles(true));
        openGrimoire.addEventListener("click", openTheGrimoire);
        closeGrimoire.addEventListener("click", closeTheGrimoire);
        closeWish.addEventListener("click", () => wish.classList.remove("show"));
        wish.addEventListener("click", event => {
            if (event.target === wish) wish.classList.remove("show");
        });

        document.addEventListener("keydown", event => {
            if (event.key === "Escape") {
                wish.classList.remove("show");
            }
        });

        createAmbientParticles();
