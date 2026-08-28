// =========================================
// GENU-INE — SCRIPT
// =========================================

document.addEventListener("DOMContentLoaded", () => {

    // =========================================
    // ELEMENTS
    // =========================================

    const heroTitle = document.querySelector(".hero-title");
    const smallText = document.querySelector(".small-text");
    const bottomText = document.querySelector(".bottom-text");
    const scrollText = document.querySelector(".scroll");
    const orb = document.querySelector(".orb");
    const stars = document.querySelectorAll(".star");

    const cursor = document.querySelector(".cursor");

    // =========================================
    // HERO INTRO ANIMATION
    // =========================================

    if (heroTitle) {
        heroTitle.style.opacity = "0";
        heroTitle.style.transform =
            "translate(-50%, -40%)";

        setTimeout(() => {
            heroTitle.style.transition =
                "opacity 1.5s ease, transform 1.5s cubic-bezier(0.16, 1, 0.3, 1)";

            heroTitle.style.opacity = "1";
            heroTitle.style.transform =
                "translate(-50%, -50%)";
        }, 300);
    }

    if (smallText) {
        smallText.style.opacity = "0";

        setTimeout(() => {
            smallText.style.transition =
                "opacity 1s ease";

            smallText.style.opacity = "1";
        }, 700);
    }

    if (bottomText) {
        bottomText.style.opacity = "0";

        setTimeout(() => {
            bottomText.style.transition =
                "opacity 1s ease";

            bottomText.style.opacity = "1";
        }, 1000);
    }

    if (scrollText) {
        scrollText.style.opacity = "0";

        setTimeout(() => {
            scrollText.style.transition =
                "opacity 1s ease";

            scrollText.style.opacity = "1";
        }, 1300);
    }

    if (orb) {
        orb.style.opacity = "0";

        setTimeout(() => {
            orb.style.transition =
                "opacity 1.5s ease";

            orb.style.opacity = "1";
        }, 500);
    }

    stars.forEach((star, index) => {

        star.style.opacity = "0";

        setTimeout(() => {

            star.style.transition =
                "opacity 1s ease";

            star.style.opacity = "1";

        }, 800 + index * 300);

    });


    // =========================================
    // MOUSE PARALLAX EFFECT
    // =========================================

    document.addEventListener("mousemove", (event) => {

        const mouseX = event.clientX;
        const mouseY = event.clientY;

        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;

        const x = (mouseX - centerX) / 30;
        const y = (mouseY - centerY) / 30;


        // Orb movement
        if (orb) {
            orb.style.transform =
                `translate(${x}px, ${y}px)`;
        }


        // Stars movement
        stars.forEach((star, index) => {

            const speed = (index + 1) * 2;

            star.style.transform =
                `translate(${x * speed}px, ${y * speed}px)`;

        });


        // Title movement
        if (heroTitle) {

            const titleX =
                (event.clientX / window.innerWidth - 0.5) * 10;

            const titleY =
                (event.clientY / window.innerHeight - 0.5) * 10;

            heroTitle.style.marginLeft =
                `${titleX}px`;

            heroTitle.style.marginTop =
                `${titleY}px`;
        }

    });


    // =========================================
    // SCROLL REVEAL FUNCTION
    // =========================================

    function createRevealObserver(
        element,
        animation,
        threshold = 0.2
    ) {

        if (!element) return;

        const observer =
            new IntersectionObserver(
                (entries) => {

                    entries.forEach((entry) => {

                        if (entry.isIntersecting) {

                            animation();

                            observer.unobserve(element);
                        }

                    });

                },
                {
                    threshold: threshold
                }
            );

        observer.observe(element);
    }


    // =========================================
    // COLLIDE
    // =========================================

    const collide =
        document.querySelector(".collide");

    const collideTitle =
        document.querySelector(".collide h2");

    const collideText =
        document.querySelector(".collide-text");

    const collideNumber =
        document.querySelector(
            ".collide .section-number"
        );


    if (collideTitle) {
        collideTitle.style.opacity = "0";
        collideTitle.style.transform =
            "translateY(100px)";
    }

    if (collideText) {
        collideText.style.opacity = "0";
        collideText.style.transform =
            "translateY(40px)";
    }

    if (collideNumber) {
        collideNumber.style.opacity = "0";
    }


    createRevealObserver(
        collide,
        () => {

            if (collideTitle) {

                collideTitle.style.transition =
                    "opacity 1.2s ease, transform 1.2s cubic-bezier(0.16, 1, 0.3, 1)";

                collideTitle.style.opacity = "1";

                collideTitle.style.transform =
                    "translateY(0)";
            }


            if (collideText) {

                collideText.style.transition =
                    "opacity 1s ease, transform 1s ease";

                collideText.style.opacity = "1";

                collideText.style.transform =
                    "translateY(0)";
            }


            if (collideNumber) {

                collideNumber.style.transition =
                    "opacity 0.8s ease";

                collideNumber.style.opacity = "0.5";
            }

        },
        0.3
    );


    // =========================================
    // ASSEMBLE
    // =========================================

    const assemble =
        document.querySelector(".assemble");

    const assembleImage =
        document.querySelector(".assemble-image");

    const assembleTitle =
        document.querySelector(".assemble h2");


    if (assembleImage) {

        assembleImage.style.opacity = "0";

        assembleImage.style.transform =
            "scale(0.75)";
    }


    if (assembleTitle) {

        assembleTitle.style.opacity = "0";

        assembleTitle.style.transform =
            "translateY(100px)";
    }


    createRevealObserver(
        assemble,
        () => {

            if (assembleImage) {

                assembleImage.style.transition =
                    "opacity 1.3s ease, transform 1.5s cubic-bezier(0.16, 1, 0.3, 1)";

                assembleImage.style.opacity = "1";

                assembleImage.style.transform =
                    "scale(1)";
            }


            setTimeout(() => {

                if (assembleTitle) {

                    assembleTitle.style.transition =
                        "opacity 1s ease, transform 1s cubic-bezier(0.16, 1, 0.3, 1)";

                    assembleTitle.style.opacity = "1";

                    assembleTitle.style.transform =
                        "translateY(0)";
                }

            }, 300);

        },
        0.2
    );


    // =========================================
    // ARTISTS
    // =========================================

    const artistsSection =
        document.querySelector(".artists");

    const artistRows =
        document.querySelectorAll(".artist");


    artistRows.forEach((artist) => {

        artist.style.opacity = "0";

        artist.style.transform =
            "translateX(-80px)";

    });


    createRevealObserver(
        artistsSection,
        () => {

            artistRows.forEach(
                (artist, index) => {

                    setTimeout(() => {

                        artist.style.transition =
                            "opacity 0.9s ease, transform 1s cubic-bezier(0.16, 1, 0.3, 1)";

                        artist.style.opacity = "1";

                        artist.style.transform =
                            "translateX(0)";

                    }, index * 200);

                }
            );

        },
        0.2
    );


    // =========================================
    // PROJECTS
    // =========================================

    const projectsSection =
        document.querySelector(".projects");

    const projects =
        document.querySelectorAll(".project");


    projects.forEach((project) => {

        const visual =
            project.querySelector(
                ".project-visual"
            );

        const info =
            project.querySelector(
                ".project-info"
            );


        if (visual) {

            visual.style.opacity = "0";

            visual.style.transform =
                "scale(0.85)";
        }


        if (info) {

            info.style.opacity = "0";

            info.style.transform =
                "translateY(30px)";
        }

    });


    createRevealObserver(
        projectsSection,
        () => {

            projects.forEach(
                (project, index) => {

                    const visual =
                        project.querySelector(
                            ".project-visual"
                        );

                    const info =
                        project.querySelector(
                            ".project-info"
                        );


                    setTimeout(() => {

                        if (visual) {

                            visual.style.transition =
                                "opacity 1.2s ease, transform 1.4s cubic-bezier(0.16, 1, 0.3, 1)";

                            visual.style.opacity = "1";

                            visual.style.transform =
                                "scale(1)";
                        }


                        setTimeout(() => {

                            if (info) {

                                info.style.transition =
                                    "opacity 0.8s ease, transform 0.8s ease";

                                info.style.opacity = "1";

                                info.style.transform =
                                    "translateY(0)";
                            }

                        }, 300);

                    }, index * 300);

                }
            );

        },
        0.15
    );


    // =========================================
    // THE BRIEF
    // =========================================

    const brief =
        document.querySelector(".brief");

    const briefTitle =
        document.querySelector(".brief h2");

    const briefText =
        document.querySelector(".brief-text");

    const briefNumber =
        document.querySelector(
            ".brief .section-number"
        );


    if (briefTitle) {

        briefTitle.style.opacity = "0";

        briefTitle.style.transform =
            "translateY(100px)";
    }


    if (briefText) {

        briefText.style.opacity = "0";

        briefText.style.transform =
            "translateY(40px)";
    }


    if (briefNumber) {

        briefNumber.style.opacity = "0";
    }


    createRevealObserver(
        brief,
        () => {

            if (briefTitle) {

                briefTitle.style.transition =
                    "opacity 1.2s ease, transform 1.2s cubic-bezier(0.16, 1, 0.3, 1)";

                briefTitle.style.opacity = "1";

                briefTitle.style.transform =
                    "translateY(0)";
            }


            setTimeout(() => {

                if (briefText) {

                    briefText.style.transition =
                        "opacity 1s ease, transform 1s ease";

                    briefText.style.opacity = "1";

                    briefText.style.transform =
                        "translateY(0)";
                }

            }, 400);


            if (briefNumber) {

                briefNumber.style.transition =
                    "opacity 0.8s ease";

                briefNumber.style.opacity =
                    "0.5";
            }

        },
        0.25
    );


    // =========================================
    // FOOTER
    // =========================================

    const footer =
        document.querySelector("footer");


    if (footer) {

        footer.style.opacity = "0";

        footer.style.transform =
            "translateY(30px)";


        createRevealObserver(
            footer,
            () => {

                footer.style.transition =
                    "opacity 1s ease, transform 1s ease";

                footer.style.opacity = "1";

                footer.style.transform =
                    "translateY(0)";

            },
            0.2
        );

    }


    // =========================================
    // CUSTOM CURSOR
    // =========================================

    if (
        cursor &&
        window.matchMedia(
            "(min-width: 769px)"
        ).matches
    ) {

        document.addEventListener(
            "mousemove",
            (event) => {

                cursor.style.left =
                    `${event.clientX}px`;

                cursor.style.top =
                    `${event.clientY}px`;

            }
        );


        const interactiveElements =
            document.querySelectorAll(
                "a, .artist, .project-visual"
            );


        interactiveElements.forEach(
            (element) => {

                element.addEventListener(
                    "mouseenter",
                    () => {

                        cursor.style.width =
                            "35px";

                        cursor.style.height =
                            "35px";

                        cursor.style.backgroundColor =
                            "rgba(23, 21, 28, 0.08)";
                    }
                );


                element.addEventListener(
                    "mouseleave",
                    () => {

                        cursor.style.width =
                            "12px";

                        cursor.style.height =
                            "12px";

                        cursor.style.backgroundColor =
                            "transparent";
                    }
                );

            }
        );

    }


    // =========================================
    // CONFETTI
    // =========================================

    const canvas =
        document.getElementById(
            "confetti-canvas"
        );


    if (canvas) {

        const ctx =
            canvas.getContext("2d");

        let confetti = [];

        let animationRunning = false;


        function resizeCanvas() {

            canvas.width =
                window.innerWidth;

            canvas.height =
                window.innerHeight;
        }


        resizeCanvas();


        window.addEventListener(
            "resize",
            resizeCanvas
        );


        function createConfetti(x, y) {

            const colors = [
                "#ffffff",
                "#d9ff00",
                "#ff4d6d",
                "#4dabf7",
                "#ffd43b",
                "#845ef7"
            ];


            for (let i = 0; i < 100; i++) {

                confetti.push({

                    x: x,
                    y: y,

                    size:
                        Math.random() * 7 + 4,

                    color:
                        colors[
                            Math.floor(
                                Math.random() *
                                colors.length
                            )
                        ],

                    speedX:
                        (Math.random() - 0.5) * 12,

                    speedY:
                        (Math.random() - 0.5) * 12 - 5,

                    gravity: 0.25,

                    rotation:
                        Math.random() *
                        Math.PI * 2,

                    rotationSpeed:
                        (Math.random() - 0.5) *
                        0.2,

                    life: 100

                });

            }


            if (!animationRunning) {

                animationRunning = true;

                animateConfetti();
            }

        }


        function animateConfetti() {

            ctx.clearRect(
                0,
                0,
                canvas.width,
                canvas.height
            );


            confetti.forEach(
                (piece) => {

                    piece.x +=
                        piece.speedX;

                    piece.y +=
                        piece.speedY;

                    piece.speedY +=
                        piece.gravity;

                    piece.rotation +=
                        piece.rotationSpeed;

                    piece.life--;


                    ctx.save();


                    ctx.translate(
                        piece.x,
                        piece.y
                    );


                    ctx.rotate(
                        piece.rotation
                    );


                    ctx.fillStyle =
                        piece.color;


                    ctx.fillRect(
                        -piece.size / 2,
                        -piece.size / 2,
                        piece.size,
                        piece.size * 0.6
                    );


                    ctx.restore();

                }
            );


            confetti =
                confetti.filter(
                    (piece) =>
                        piece.life > 0
                );


            if (confetti.length > 0) {

                requestAnimationFrame(
                    animateConfetti
                );

            } else {

                animationRunning = false;

                ctx.clearRect(
                    0,
                    0,
                    canvas.width,
                    canvas.height
                );

            }

        }


        const confettiButtons =
            document.querySelectorAll(
                ".btn"
            );


        confettiButtons.forEach(
            (button) => {

                button.addEventListener(
                    "click",
                    (event) => {

                        createConfetti(
                            event.clientX,
                            event.clientY
                        );

                    }
                );

            }
        );

    }


    // =========================================
    // NAVIGATION ACTIVE EFFECT
    // =========================================

    const navLinks =
        document.querySelectorAll(
            "nav a"
        );


    navLinks.forEach((link) => {

        link.addEventListener(
            "click",
            () => {

                navLinks.forEach(
                    (item) => {
                        item.classList.remove(
                            "active"
                        );
                    }
                );

                link.classList.add(
                    "active"
                );

            }
        );

    });


    // =========================================
    // CONSOLE MESSAGE
    // =========================================

    console.log(
        "GENU-INE website loaded."
    );

});
