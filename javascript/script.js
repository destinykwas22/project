// // Get the particle container from the HTML
// const particleContainer = document.getElementById("particles");

// // Decide how many particles we want
// const numberOfParticles = 60;


// // Create the particles
// for (let i = 0; i < numberOfParticles; i++) {

//     // Create a new HTML div
//     const particle = document.createElement("div");

//     // Give the div the particle CSS class
//     particle.classList.add("particle");

//     // Give each particle a random horizontal position
//     particle.style.left = Math.random() * 100 + "%";

//     // Give each particle a random animation duration
//     particle.style.animationDuration =
//         (Math.random() * 10 + 5) + "s";

//     // Give each particle a random animation delay
//     particle.style.animationDelay =
//         Math.random() * 10 + "s";

//     // Give each particle a random size
//     const size = Math.random() * 3 + 1;

//     particle.style.width = size + "px";
//     particle.style.height = size + "px";

//     // Add the particle to the page
//     particleContainer.appendChild(particle);

// }

// // =================================
// // BIRTHDAY UNLOCK FUNCTIONALITY
// // =================================

// // Find the unlock form
// const unlockForm = document.getElementById("unlockForm");

// // Find the birthday input
// const birthdayInput = document.getElementById("birthdayCode");

// // Find the error message area
// const errorMessage = document.getElementById("errorMessage");


// // Only run this code if the unlock form exists
// if (unlockForm) {

//     // Listen for form submission
//     unlockForm.addEventListener("submit", function(event) {

//         // Prevent the page from refreshing
//         event.preventDefault();

//         // Get the code entered by the visitor
//         const enteredCode = birthdayInput.value.trim();

//         // Replace this with his actual birthday in DDMMYYYY format
//         const correctCode = "12122003";


//         // Compare the entered code with the correct code
//         if (enteredCode === correctCode) {

//             // Display a success message
//             errorMessage.style.color = "#d6b36a";
//             errorMessage.textContent = "Access granted. Get ready!";

//             // Move to the birthday reveal page
//             setTimeout(function() {
//                 window.location.href = "reveal.html";
//             }, 1200);

//         } else {

//             // Display an error message
//             errorMessage.style.color = "#ff9999";
//             errorMessage.textContent = "That isn't quite right. Try again.";

//             // Clear the incorrect entry
//             birthdayInput.value = "";

//         }

//     });

// }

// // =================================
// // FLOATING GOLDEN PARTICLES
// // =================================

// const particlesContainer = document.getElementById("particles");

// if (particlesContainer) {

//     const numberOfParticles = 60;

//     for (let i = 0; i < numberOfParticles; i++) {

//         const particle = document.createElement("div");

//         particle.classList.add("particle");

//         particle.style.left = Math.random() * 100 + "%";

//         particle.style.animationDuration =
//             (Math.random() * 10 + 5) + "s";

//         particle.style.animationDelay =
//             Math.random() * 10 + "s";

//         const size = Math.random() * 3 + 1;
//         particle.style.width = size + "px";
//         particle.style.height = size + "px";

//         particleContainer.appendChild(particle);

//     }

// }

// /* =========================================
//    SHARED WEBSITE NAVIGATION
// ========================================= */

// (function () {

//     const menuButton = document.getElementById("menuToggle");
//     const navigation = document.getElementById("siteNav");

//     // Stop if this page does not contain the navigation
//     if (!menuButton || !navigation) {
//         return;
//     }

//     // Open and close the mobile menu
//     menuButton.addEventListener("click", function () {

//         navigation.classList.toggle("show");
//         menuButton.classList.toggle("open");

//         const isExpanded = menuButton.classList.contains("open");

//         menuButton.setAttribute("aria-expanded", isExpanded);

//     });


//     // Highlight the page currently being viewed
//     const currentPage = window.location.pathname.split("/").pop();

//     const navigationLinks = navigation.querySelectorAll("a");

//     navigationLinks.forEach(function (link) {

//         const linkPage = link.getAttribute("href");

//         if (linkPage === currentPage) {

//             link.classList.add("active");

//             link.setAttribute("aria-current", "page");

//         }

//     });


//     // Close the mobile menu after a link is selected
//     navigationLinks.forEach(function (link) {

//         link.addEventListener("click", function () {

//             navigation.classList.remove("show");
//             menuButton.classList.remove("open");

//             menuButton.setAttribute("aria-expanded", "false");

//         });

//     });

// })();

// /* =================================
//    BIRTHDAY SERENADE PLAYER
// ================================= */

// (function () {

//     const song = document.getElementById("birthdaySong");
//     const button = document.getElementById("serenadeButton");
//     const card = document.getElementById("serenadeCard");
//     const waves = document.getElementById("soundWaves");
//     const message = document.getElementById("serenadeMessage");

//     if (!song || !button || !card || !waves) {
//         return;
//     }

//     button.addEventListener("click", function () {

//         if (song.paused) {

//             song.play().then(function () {

//                 button.textContent = "❚❚ Pause Serenade";
//                 card.classList.add("playing");
//                 waves.classList.add("active");
//                 message.textContent = "A little birthday song, exclusively for you. ♡";

//             }).catch(function () {

//                 message.textContent = "Please check that your birthday serenade audio file is available.";

//             });

//         } else {

//             song.pause();

//             button.textContent = "▶ Continue Serenade";
//             card.classList.remove("playing");
//             waves.classList.remove("active");

//         }

//     });

//     song.addEventListener("ended", function () {

//         button.textContent = "▶ Play Again";
//         card.classList.remove("playing");
//         waves.classList.remove("active");

//         message.textContent = "And that's my little birthday performance for you. Happy birthday, Odogwu! ♡";

//     });

// })();

// /* =================================
//    INTERACTIVE BIRTHDAY GIFT
// ================================= */

// (function () {

//     const giftBox = document.getElementById("giftBox");
//     const giftMessage = document.getElementById("giftMessage");
//     const giftInstruction = document.getElementById("giftInstruction");
//     const giftHint = document.getElementById("giftHint");

//     if (!giftBox || !giftMessage) {
//         return;
//     }

//     giftBox.addEventListener("click", function () {

//         if (giftBox.classList.contains("open")) {
//             return;
//         }

//         giftBox.classList.add("open");

//         giftInstruction.textContent = "And here's something I want you to remember...";
//         giftHint.textContent = "YOUR SURPRISE HAS BEEN REVEALED";

//         setTimeout(function () {
//             giftMessage.classList.add("show");

//             giftMessage.scrollIntoView({
//                 behavior: "smooth",
//                 block: "center"
//             });

//         }, 900);

//     });

// })();

// /* =================================
//    BIRTHDAY CODE UNLOCK
// ================================= */

// (function () {

//     const unlockForm = document.getElementById("unlockForm");

//     if (!unlockForm) {
//         return;
//     }

//     const birthdayInput = document.getElementById("birthdayCode");
//     const errorMessage = document.getElementById("unlockError");

//     // CHANGE THIS TO HIS ACTUAL BIRTHDAY
//     // FORMAT: DDMMYYYY

//     const correctBirthdayCode = "12122003";

//     unlockForm.addEventListener("submit", function (event) {

//         event.preventDefault();

//         const enteredCode = birthdayInput.value.trim();

//         if (enteredCode === correctBirthdayCode) {

//             errorMessage.textContent = "";

//             sessionStorage.setItem("birthdayUnlocked", "true");

//             window.location.href = "reveal.html";

//         } else {

//             errorMessage.textContent =
//                 "That isn't quite right. Try entering your birthday date again.";

//             birthdayInput.value = "";

//             birthdayInput.focus();

//         }

//     });

// })();

// /* =================================
//    BIRTHDAY REVEAL TRANSITION
// ================================= */

// (function () {

//     const enterButton = document.getElementById("enterCelebration");

//     if (!enterButton) {
//         return;
//     }

//     enterButton.addEventListener("click", function () {

//         enterButton.disabled = true;
//         enterButton.innerHTML = "Preparing Your Celebration...";

//         document.querySelector(".reveal-container").style.transition =
//             "opacity 1s ease, transform 1s ease";

//         document.querySelector(".reveal-container").style.opacity = "0";
//         document.querySelector(".reveal-container").style.transform =
//             "translateY(-30px)";

//         setTimeout(function () {
//             window.location.href = "home.html";
//         }, 1000);

//     });

// })();

// /* =================================
//    GROWTH GALLERY LIGHTBOX
// ================================= */

// (function () {

//     const gallery = document.querySelector(".growth-gallery-section");
//     const lightbox = document.getElementById("galleryLightbox");

//     if (!gallery || !lightbox) {
//         return;
//     }

//     const photos = Array.from(
//         gallery.querySelectorAll(".gallery-photo img")
//     );

//     const lightboxImage = document.getElementById("lightboxImage");
//     const lightboxCaption = document.getElementById("lightboxCaption");
//     const lightboxCounter = document.getElementById("lightboxCounter");

//     const closeButton = document.getElementById("lightboxClose");
//     const previousButton = document.getElementById("lightboxPrev");
//     const nextButton = document.getElementById("lightboxNext");

//     let currentIndex = 0;
//     let previousFocus = null;


//     function showPhoto(index) {

//         currentIndex = (index + photos.length) % photos.length;

//         const selectedPhoto = photos[currentIndex];

//         lightboxImage.src = selectedPhoto.src;
//         lightboxImage.alt = selectedPhoto.alt;

//         lightboxCaption.textContent = selectedPhoto.alt;

//         lightboxCounter.textContent =
//             `${currentIndex + 1} / ${photos.length}`;

//     }


//     function openLightbox(index) {

//         previousFocus = document.activeElement;

//         showPhoto(index);

//         lightbox.classList.add("active");
//         lightbox.setAttribute("aria-hidden", "false");

//         document.body.style.overflow = "hidden";

//         closeButton.focus();

//     }


//     function closeLightbox() {

//         lightbox.classList.remove("active");
//         lightbox.setAttribute("aria-hidden", "true");

//         document.body.style.overflow = "";

//         lightboxImage.src = "";

//         if (previousFocus) {
//             previousFocus.focus();
//         }

//     }


//     gallery.addEventListener("click", function (event) {

//         const clickedButton = event.target.closest(".gallery-photo");

//         if (!clickedButton) {
//             return;
//         }

//         const clickedImage = clickedButton.querySelector("img");

//         const index = photos.indexOf(clickedImage);

//         if (index !== -1) {
//             openLightbox(index);
//         }

//     });


//     closeButton.addEventListener("click", closeLightbox);

//     previousButton.addEventListener("click", function () {
//         showPhoto(currentIndex - 1);
//     });

//     nextButton.addEventListener("click", function () {
//         showPhoto(currentIndex + 1);
//     });


//     lightbox.addEventListener("click", function (event) {

//         if (event.target === lightbox) {
//             closeLightbox();
//         }

//     });


//     document.addEventListener("keydown", function (event) {

//         if (!lightbox.classList.contains("active")) {
//             return;
//         }

//         if (event.key === "Escape") {
//             closeLightbox();
//         }

//         if (event.key === "ArrowRight") {
//             showPhoto(currentIndex + 1);
//         }

//         if (event.key === "ArrowLeft") {
//             showPhoto(currentIndex - 1);
//         }

//     });

// })();

// /* =================================
//    REAL YOU PHOTO GALLERY LIGHTBOX
// ================================= */

// (() => {

//     const galleryPhotos = [
//         ...document.querySelectorAll(".gallery-photo")
//     ];

//     const lightbox = document.getElementById("galleryLightbox");
//     const lightboxImage = document.getElementById("lightboxImage");
//     const lightboxCounter = document.getElementById("lightboxCounter");

//     const closeButton = document.getElementById("lightboxClose");
//     const previousButton = document.getElementById("lightboxPrev");
//     const nextButton = document.getElementById("lightboxNext");

//     if (!galleryPhotos.length || !lightbox) return;

//     let currentIndex = 0;

//     function showPhoto(index) {

//         currentIndex = (index + galleryPhotos.length) % galleryPhotos.length;

//         const selectedPhoto = galleryPhotos[currentIndex];

//         const image = selectedPhoto.querySelector("img");

//         lightboxImage.src = selectedPhoto.dataset.full;
//         lightboxImage.alt = image.alt;

//         lightboxCounter.textContent =
//             `${currentIndex + 1} / ${galleryPhotos.length}`;

//     }

//     function openLightbox(index) {

//         showPhoto(index);

//         lightbox.classList.add("active");
//         lightbox.setAttribute("aria-hidden", "false");

//         document.body.style.overflow = "hidden";

//         closeButton.focus();

//     }

//     function closeLightbox() {

//         lightbox.classList.remove("active");
//         lightbox.setAttribute("aria-hidden", "true");

//         document.body.style.overflow = "";

//     }

//     galleryPhotos.forEach((photo, index) => {

//         photo.addEventListener("click", () => {
//             openLightbox(index);
//         });

//     });

//     closeButton.addEventListener("click", closeLightbox);

//     previousButton.addEventListener("click", () => {
//         showPhoto(currentIndex - 1);
//     });

//     nextButton.addEventListener("click", () => {
//         showPhoto(currentIndex + 1);
//     });

//     lightbox.addEventListener("click", (event) => {

//         if (event.target === lightbox) {
//             closeLightbox();
//         }

//     });

//     document.addEventListener("keydown", (event) => {

//         if (!lightbox.classList.contains("active")) return;

//         if (event.key === "Escape") {
//             closeLightbox();
//         }

//         if (event.key === "ArrowRight") {
//             showPhoto(currentIndex + 1);
//         }

//         if (event.key === "ArrowLeft") {
//             showPhoto(currentIndex - 1);
//         }

//     });

// })();

/* =====================================================
   BSN BIRTHDAY WEBSITE — SHARED JAVASCRIPT

   This file is shared by the website's different pages.
   Each feature checks that its HTML elements exist before
   trying to use them, so a feature on one page will not
   break a different page that does not contain it.
===================================================== */


/* =========================================
   1. FLOATING GOLDEN PARTICLES
========================================= */

(function createFloatingParticles() {

    const particleContainer = document.getElementById("particles");

    // Not every page is required to have a particle container.
    if (!particleContainer) {
        return;
    }

    // Avoid creating a second set if this script is accidentally loaded twice.
    if (particleContainer.dataset.initialized === "true") {
        return;
    }

    particleContainer.dataset.initialized = "true";

    const numberOfParticles = 60;

    for (let i = 0; i < numberOfParticles; i++) {

        const particle = document.createElement("div");

        particle.classList.add("particle");

        particle.style.left = Math.random() * 100 + "%";

        particle.style.animationDuration =
            (Math.random() * 10 + 5) + "s";

        particle.style.animationDelay =
            Math.random() * 10 + "s";

        const size = Math.random() * 3 + 1;

        particle.style.width = size + "px";
        particle.style.height = size + "px";

        particleContainer.appendChild(particle);
    }

})();


/* =========================================
   2. SHARED WEBSITE NAVIGATION
========================================= */

(function setupNavigation() {

    const menuButton = document.getElementById("menuToggle");

    const navigation = document.getElementById("siteNav");

    // Some pages do not have navigation.
    if (!menuButton || !navigation) {
        return;
    }

    const navigationLinks = navigation.querySelectorAll("a");


    function closeMenu() {

        navigation.classList.remove("show");

        menuButton.classList.remove("open");

        menuButton.setAttribute("aria-expanded", "false");

        menuButton.setAttribute(
            "aria-label",
            "Open navigation menu"
        );
    }


    function openMenu() {

        navigation.classList.add("show");

        menuButton.classList.add("open");

        menuButton.setAttribute("aria-expanded", "true");

        menuButton.setAttribute(
            "aria-label",
            "Close navigation menu"
        );
    }


    menuButton.addEventListener("click", function () {

        const isOpen = menuButton.classList.contains("open");

        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }

    });


    // Close the mobile menu after a visitor selects a page.
    navigationLinks.forEach(function (link) {

        link.addEventListener("click", closeMenu);

    });


    // Close the menu when Escape is pressed.
    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            closeMenu();
        }

    });


    // Close the menu when the visitor clicks outside it.
    document.addEventListener("click", function (event) {

        const clickedInsideMenu =
            navigation.contains(event.target);

        const clickedMenuButton =
            menuButton.contains(event.target);

        if (!clickedInsideMenu && !clickedMenuButton) {
            closeMenu();
        }

    });


    // Highlight the navigation link for the current page.
    const currentPage = window.location.pathname.split("/").pop();

    navigationLinks.forEach(function (link) {

        const linkPage = link.getAttribute("href").split("/").pop();

        const isCurrentPage = linkPage === currentPage;

        link.classList.toggle("active", isCurrentPage);

        if (isCurrentPage) {

            link.setAttribute("aria-current", "page");

        } else {

            link.removeAttribute("aria-current");

        }

    });

})();


/* =========================================
   3. BIRTHDAY CODE UNLOCK
========================================= */

(function setupBirthdayUnlock() {

    const unlockForm = document.getElementById("unlockForm");

    // Only the unlock page contains this form.
    if (!unlockForm) {
        return;
    }

    const birthdayInput = document.getElementById("birthdayCode");

    // Support either message ID used in earlier versions.
    const feedbackMessage =
        document.getElementById("unlockError") ||
        document.getElementById("errorMessage");


    if (!birthdayInput) {

        console.error(
            "The unlock form is missing the #birthdayCode input."
        );

        return;
    }


    // Birthday code format: DDMMYYYY.
    // This preserves the code already in your original script.
    const correctBirthdayCode = "12122003";
    let isRedirecting = false;


    unlockForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // Prevent repeated submissions while redirecting.
        if (isRedirecting) {
            return;
        }

        const enteredCode = birthdayInput.value.trim();


        if (enteredCode === correctBirthdayCode) {

            isRedirecting = true;

            if (feedbackMessage) {

                feedbackMessage.textContent =
                    "Access granted. Get ready!";

                feedbackMessage.style.color = "#d6b36a";

            }


            // Remember that the code was entered in this session.
            try {

                sessionStorage.setItem(
                    "birthdayUnlocked",
                    "true"
                );

            } catch (error) {

                // Redirect can still work if storage is unavailable.

            }


            window.setTimeout(function () {

                window.location.href = "reveal.html";

            }, 1200);


        } else {

            if (feedbackMessage) {

                feedbackMessage.textContent =
                    "That isn't quite right. Try entering your birthday date again.";

                feedbackMessage.style.color = "#ff9999";

            }

            birthdayInput.value = "";

            birthdayInput.focus();

        }

    });

})();


/* =========================================
   4. BIRTHDAY REVEAL TRANSITION
========================================= */

(function setupRevealTransition() {

    const enterButton =
        document.getElementById("enterCelebration");

    const revealContainer =
        document.querySelector(".reveal-container");


    if (!enterButton || !revealContainer) {
        return;
    }


    enterButton.addEventListener("click", function () {

        // Avoid starting the transition more than once.
        if (enterButton.disabled) {
            return;
        }

        enterButton.disabled = true;

        enterButton.textContent =
            "Preparing Your Celebration...";


        revealContainer.style.transition =
            "opacity 1s ease, transform 1s ease";

        revealContainer.style.opacity = "0";

        revealContainer.style.transform =
            "translateY(-30px)";


        window.setTimeout(function () {

            window.location.href = "home.html";

        }, 1000);

    });

})();


/* =========================================
   5. INTERACTIVE BIRTHDAY GIFT
========================================= */

(function setupBirthdayGift() {

    const giftBox = document.getElementById("giftBox");

    const giftMessage = document.getElementById("giftMessage");

    const giftInstruction =
        document.getElementById("giftInstruction");

    const giftHint = document.getElementById("giftHint");


    if (!giftBox || !giftMessage) {
        return;
    }


    giftBox.setAttribute("aria-expanded", "false");


    giftBox.addEventListener("click", function () {

        // The gift should only open once.
        if (giftBox.classList.contains("open")) {
            return;
        }


        giftBox.classList.add("open");

        giftBox.setAttribute("aria-expanded", "true");

        giftBox.setAttribute(
            "aria-label",
            "Birthday gift opened"
        );


        if (giftInstruction) {

            giftInstruction.textContent =
                "And here's something I want you to remember...";

        }


        if (giftHint) {

            giftHint.textContent =
                "YOUR SURPRISE HAS BEEN REVEALED";

        }


        window.setTimeout(function () {

            giftMessage.classList.add("show");

            giftMessage.scrollIntoView({

                behavior: "smooth",

                block: "center"

            });

        }, 900);

    });

})();


/* =========================================
   6. REAL YOU — GROWTH PHOTO GALLERY
========================================= */

(function setupGrowthGalleryLightbox() {

    const photoButtons = Array.from(

        document.querySelectorAll(
            ".growth-gallery-section .gallery-photo"
        )

    );


    const lightbox =
        document.getElementById("galleryLightbox");


    // The lightbox is only used on the Real You page.
    if (photoButtons.length === 0 || !lightbox) {
        return;
    }


    const lightboxImage =
        document.getElementById("lightboxImage");

    const lightboxCounter =
        document.getElementById("lightboxCounter");

    const closeButton =
        document.getElementById("lightboxClose");

    const previousButton =
        document.getElementById("lightboxPrev");

    const nextButton =
        document.getElementById("lightboxNext");


    // Make sure all lightbox controls exist.
    if (
        !lightboxImage ||
        !lightboxCounter ||
        !closeButton ||
        !previousButton ||
        !nextButton
    ) {

        console.error(
            "The Real You photo lightbox is missing one or more required elements."
        );

        return;
    }


    let currentIndex = 0;

    let previouslyFocusedElement = null;

    let previousBodyOverflow = "";


    function showPhoto(index) {

        currentIndex =
            (index + photoButtons.length) % photoButtons.length;


        const selectedButton = photoButtons[currentIndex];

        const selectedImage =
            selectedButton.querySelector("img");


        if (!selectedImage) {
            return;
        }


        // Use the image already displayed in the gallery.
        // This avoids broken data-full paths.
        lightboxImage.src =
            selectedImage.currentSrc || selectedImage.src;

        lightboxImage.alt =
            selectedImage.alt ||
            "Photograph from the growth gallery";


        lightboxCounter.textContent =
            (currentIndex + 1) + " / " + photoButtons.length;

    }


    function openLightbox(index) {

        previouslyFocusedElement = document.activeElement;

        previousBodyOverflow = document.body.style.overflow;


        showPhoto(index);


        lightbox.classList.add("active");

        lightbox.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";


        closeButton.focus();

    }


    function closeLightbox() {

        lightbox.classList.remove("active");

        lightbox.setAttribute("aria-hidden", "true");

        document.body.style.overflow = previousBodyOverflow;

        lightboxImage.removeAttribute("src");


        if (previouslyFocusedElement) {

            previouslyFocusedElement.focus();

        }

    }


    // Attach one click handler to each gallery photo button.
    photoButtons.forEach(function (photoButton, index) {

        photoButton.addEventListener("click", function () {

            openLightbox(index);

        });

    });


    closeButton.addEventListener("click", closeLightbox);


    previousButton.addEventListener("click", function () {

        showPhoto(currentIndex - 1);

    });


    nextButton.addEventListener("click", function () {

        showPhoto(currentIndex + 1);

    });


    // Clicking the dark area outside the photograph closes it.
    lightbox.addEventListener("click", function (event) {

        if (event.target === lightbox) {

            closeLightbox();

        }

    });


    // Keyboard controls work only while the lightbox is open.
    document.addEventListener("keydown", function (event) {

        if (!lightbox.classList.contains("active")) {
            return;
        }


        if (event.key === "Escape") {

            closeLightbox();

        } else if (event.key === "ArrowRight") {

            event.preventDefault();

            showPhoto(currentIndex + 1);

        } else if (event.key === "ArrowLeft") {

            event.preventDefault();

            showPhoto(currentIndex - 1);

        }

    });

})();


/* =====================================================
   END OF SHARED JAVASCRIPT
===================================================== */

/* ==========================================
   7. CINEMATIC BIRTHDAY INTRODUCTION
========================================== */

(function setupCinematicIntroduction() {

    const cinematicIntro =
        document.getElementById("cinematicIntro");

    const skipButton =
        document.getElementById("skipCinematic");

    const revealContainer =
        document.getElementById("revealContainer");

    // Only run on the birthday reveal page.

    if (
        !cinematicIntro ||
        !skipButton ||
        !revealContainer
    ) {
        return;
    }


    let introductionFinished = false;

    let cinematicTimer;


    // FINISH THE INTRODUCTION

    function finishIntroduction() {

        // Prevent the introduction from running twice.

        if (introductionFinished) {
            return;
        }

        introductionFinished = true;

        window.clearTimeout(cinematicTimer);


        // Fade out the cinematic screen.

        cinematicIntro.classList.add("is-leaving");


        // Reveal the original birthday screen.

        document.body.classList.remove("cinematic-active");

        document.body.classList.add("cinematic-complete");


        // Remove the cinematic screen after its transition.

        window.setTimeout(function () {

            cinematicIntro.remove();

        }, 1300);

    }


    // SKIP BUTTON

    skipButton.addEventListener("click", function () {

        finishIntroduction();

    });


    // AUTOMATIC INTRODUCTION END

    cinematicTimer = window.setTimeout(function () {

        finishIntroduction();

    }, 12500);


})();