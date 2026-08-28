// =========================
// HERO ANIMATION
// =========================

const heroTitle = document.querySelector(".hero-title");
const smallText = document.querySelector(".small-text");
const bottomText = document.querySelector(".bottom-text");
const scrollText = document.querySelector(".scroll");
const orb = document.querySelector(".orb");
const stars = document.querySelectorAll(".star");


/* Initial state */

heroTitle.style.opacity = "0";
heroTitle.style.transform = "translate(-50%, -40%)";

smallText.style.opacity = "0";
bottomText.style.opacity = "0";
scrollText.style.opacity = "0";
orb.style.opacity = "0";


/* Hero title */

setTimeout(() => {

    heroTitle.style.transition =
        "opacity 1.5s ease, transform 1.5s cubic-bezier(0.16, 1, 0.3, 1)";

    heroTitle.style.opacity = "1";

    heroTitle.style.transform =
        "translate(-50%, -50%)";

}, 300);


/* Small text */

setTimeout(() => {

    smallText.style.transition =
        "opacity 1s ease";

    smallText.style.opacity = "1";

}, 700);


/* Bottom text */

setTimeout(() => {

    bottomText.style.transition =
        "opacity 1s ease";

    bottomText.style.opacity = "1";

}, 1000);


/* Scroll */

setTimeout(() => {

    scrollText.style.transition =
        "opacity 1s ease";

    scrollText.style.opacity = "1";

}, 1300);


/* Orb */

setTimeout(() => {

    orb.style.transition =
        "opacity 1.5s ease";

    orb.style.opacity = "1";

}, 500);


/* Stars */

stars.forEach((star, index) => {

    star.style.opacity = "0";

    setTimeout(() => {

        star.style.transition =
            "opacity 1s ease";

        star.style.opacity = "1";

    }, 800 + index * 300);

});
// =========================
// MOUSE MOVEMENT
// =========================

document.addEventListener("mousemove", (event) => {

    const mouseX = event.clientX;
    const mouseY = event.clientY;

    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;

    const x = (mouseX - centerX) / 30;
    const y = (mouseY - centerY) / 30;


    // Move orb

    orb.style.transform = `
        translate(${x}px, ${y}px)
    `;


    // Move each star

    stars.forEach((star, index) => {

        const speed = (index + 1) * 3;

        star.style.transform = `
            translate(${x * speed}px, ${y * speed}px)
        `;

    });

});
// =========================
// TITLE MOUSE EFFECT
// =========================

document.addEventListener("mousemove", (event) => {

    const x = (event.clientX / window.innerWidth - 0.5) * 10;
    const y = (event.clientY / window.innerHeight - 0.5) * 10;

    heroTitle.style.marginLeft = `${x}px`;
    heroTitle.style.marginTop = `${y}px`;

});
// =========================
// COLLIDE SCROLL ANIMATION
// =========================

const collide = document.querySelector(".collide");
const collideTitle = document.querySelector(".collide h2");
const collideText = document.querySelector(".collide-text");
const collideNumber = document.querySelector(".collide .section-number");


/* Initial position */

collideTitle.style.opacity = "0";
collideTitle.style.transform = "translateY(100px)";

collideText.style.opacity = "0";
collideText.style.transform = "translateY(40px)";

collideNumber.style.opacity = "0";


/* Observer */

const collideObserver = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                collideTitle.style.transition =
                    "opacity 1.2s ease, transform 1.2s cubic-bezier(0.16, 1, 0.3, 1)";

                collideTitle.style.opacity = "1";

                collideTitle.style.transform =
                    "translateY(0)";


                collideText.style.transition =
                    "opacity 1s ease, transform 1s ease";

                collideText.style.opacity = "1";

                collideText.style.transform =
                    "translateY(0)";


                collideNumber.style.transition =
                    "opacity 0.8s ease";

                collideNumber.style.opacity = "0.5";

            }

        });

    },
    {
        threshold: 0.3
    }
);


collideObserver.observe(collide);
// =========================
// ASSEMBLE SCROLL ANIMATION
// =========================

const assemble = document.querySelector(".assemble");
const assembleImage = document.querySelector(".assemble-image");
const assembleTitle = document.querySelector(".assemble h2");


/* Initial state */

assembleImage.style.opacity = "0";
assembleImage.style.transform = "scale(0.75)";

assembleTitle.style.opacity = "0";
assembleTitle.style.transform = "translateY(100px)";


/* Observer */

const assembleObserver = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                assembleImage.style.transition =
                    "opacity 1.3s ease, transform 1.5s cubic-bezier(0.16, 1, 0.3, 1)";

                assembleImage.style.opacity = "1";

                assembleImage.style.transform =
                    "scale(1)";


                setTimeout(() => {

                    assembleTitle.style.transition =
                        "opacity 1s ease, transform 1s cubic-bezier(0.16, 1, 0.3, 1)";

                    assembleTitle.style.opacity = "1";

                    assembleTitle.style.transform =
                        "translateY(0)";

                }, 300);

            }

        });

    },
    {
        threshold: 0.2
    }
);


assembleObserver.observe(assemble);
// =========================
// ARTISTS SCROLL ANIMATION
// =========================

const artistsSection = document.querySelector(".artists");
const artistRows = document.querySelectorAll(".artist");


/* Initial state */

artistRows.forEach((artist) => {

    artist.style.opacity = "0";

    artist.style.transform = "translateX(-80px)";

});


/* Observer */

const artistsObserver = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                artistRows.forEach((artist, index) => {

                    setTimeout(() => {

                        artist.style.transition =
                            "opacity 0.9s ease, transform 1s cubic-bezier(0.16, 1, 0.3, 1)";

                        artist.style.opacity = "1";

                        artist.style.transform =
                            "translateX(0)";

                    }, index * 200);

                });

            }

        });

    },
    {
        threshold: 0.2
    }
);


artistsObserver.observe(artistsSection);
// =========================
// PROJECTS SCROLL ANIMATION
// =========================

const projectsSection = document.querySelector(".projects");
const projects = document.querySelectorAll(".project");


/* Initial state */

projects.forEach((project) => {

    const visual = project.querySelector(".project-visual");
    const info = project.querySelector(".project-info");

    visual.style.opacity = "0";
    visual.style.transform = "scale(0.85)";

    info.style.opacity = "0";
    info.style.transform = "translateY(30px)";

});


/* Observer */

const projectsObserver = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                projects.forEach((project, index) => {

                    const visual =
                        project.querySelector(".project-visual");

                    const info =
                        project.querySelector(".project-info");


                    setTimeout(() => {

                        visual.style.transition =
                            "opacity 1.2s ease, transform 1.4s cubic-bezier(0.16, 1, 0.3, 1)";

                        visual.style.opacity = "1";

                        visual.style.transform =
                            "scale(1)";


                        setTimeout(() => {

                            info.style.transition =
                                "opacity 0.8s ease, transform 0.8s ease";

                            info.style.opacity = "1";

                            info.style.transform =
                                "translateY(0)";

                        }, 300);

                    }, index * 300);

                });

            }

        });

    },
    {
        threshold: 0.15
    }
);


projectsObserver.observe(projectsSection);
// =========================
// BRIEF SCROLL ANIMATION
// =========================

const brief = document.querySelector(".brief");
const briefTitle = document.querySelector(".brief h2");
const briefText = document.querySelector(".brief-text");
const briefNumber = document.querySelector(".brief .section-number");


// Initial state

briefTitle.style.opacity = "0";
briefTitle.style.transform = "translateY(100px)";

briefText.style.opacity = "0";
briefText.style.transform = "translateY(40px)";

briefNumber.style.opacity = "0";


// Observer

const briefObserver = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                briefTitle.style.transition =
                    "opacity 1.2s ease, transform 1.2s cubic-bezier(0.16, 1, 0.3, 1)";

                briefTitle.style.opacity = "1";

                briefTitle.style.transform =
                    "translateY(0)";


                setTimeout(() => {

                    briefText.style.transition =
                        "opacity 1s ease, transform 1s ease";

                    briefText.style.opacity = "1";

                    briefText.style.transform =
                        "translateY(0)";

                }, 400);


                briefNumber.style.transition =
                    "opacity 0.8s ease";

                briefNumber.style.opacity = "0.5";

            }

        });

    },
    {
        threshold: 0.25
    }
);


briefObserver.observe(brief);
// =========================
// FOOTER ANIMATION
// =========================

const footer = document.querySelector("footer");

footer.style.opacity = "0";
footer.style.transform = "translateY(30px)";


const footerObserver = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                footer.style.transition =
                    "opacity 1s ease, transform 1s ease";

                footer.style.opacity = "1";

                footer.style.transform =
                    "translateY(0)";

            }

        });

    },
    {
        threshold: 0.2
    }
);


footerObserver.observe(footer);
// =========================
// CUSTOM CURSOR
// =========================

const cursor = document.querySelector(".cursor");

document.addEventListener("mousemove", (event) => {

    cursor.style.left = `${event.clientX}px`;

    cursor.style.top = `${event.clientY}px`;

});
// =========================
// CURSOR HOVER EFFECT
// =========================

const interactiveElements = document.querySelectorAll(
    "a, .artist, .project-visual"
);

interactiveElements.forEach((element) => {

    element.addEventListener("mouseenter", () => {

        cursor.style.width = "35px";
        cursor.style.height = "35px";

        cursor.style.backgroundColor =
            "rgba(23, 21, 28, 0.08)";

    });


    element.addEventListener("mouseleave", () => {

        cursor.style.width = "12px";
        cursor.style.height = "12px";

        cursor.style.backgroundColor =
            "transparent";

    });

});
// =========================================
// STEP 26 — CONFETTI EFFECT
// =========================================

const canvas = document.getElementById("confetti-canvas");
const ctx = canvas.getContext("2d");

let confetti = [];
let animationRunning = false;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);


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

      size: Math.random() * 7 + 4,

      color:
        colors[Math.floor(Math.random() * colors.length)],

      speedX:
        (Math.random() - 0.5) * 12,

      speedY:
        (Math.random() - 0.5) * 12 - 5,

      gravity: 0.25,

      rotation:
        Math.random() * Math.PI * 2,

      rotationSpeed:
        (Math.random() - 0.5) * 0.2,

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

  confetti.forEach((piece) => {

    piece.x += piece.speedX;
    piece.y += piece.speedY;

    piece.speedY += piece.gravity;

    piece.rotation += piece.rotationSpeed;

    piece.life--;

    ctx.save();

    ctx.translate(
      piece.x,
      piece.y
    );

    ctx.rotate(piece.rotation);

    ctx.fillStyle = piece.color;

    ctx.fillRect(
      -piece.size / 2,
      -piece.size / 2,
      piece.size,
      piece.size * 0.6
    );

    ctx.restore();

  });


  confetti =
    confetti.filter(
      (piece) => piece.life > 0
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


// =========================================
// CONFETTI ON BUTTON CLICK
// =========================================

const confettiButtons =
  document.querySelectorAll(
    ".btn"
  );

confettiButtons.forEach((button) => {

  button.addEventListener(
    "click",
    (event) => {

      createConfetti(
        event.clientX,
        event.clientY
      );

    }
  );

});
