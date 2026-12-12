
// ===================================
// TRAVELEASE JAVASCRIPT
// ===================================


// 1. CONTACT FORM VALIDATION

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        const formMessage = document.getElementById("formMessage");

        if (
            name === "" ||
            email === "" ||
            subject === "" ||
            message === ""
        ) {
            formMessage.textContent = "Please complete all fields.";
            formMessage.style.color = "red";
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            formMessage.textContent = "Please enter a valid email address.";
            formMessage.style.color = "red";
            return;
        }

        formMessage.textContent =
            "Thank you, " + name +
            "! Your message has been submitted successfully.";

        formMessage.style.color = "green";

        contactForm.reset();

    });

}


// 2. SHOW MORE DESTINATIONS FEATURE

const showMoreButton = document.getElementById("showMoreButton");

const extraDestinations = document.getElementById("extraDestinations");

if (showMoreButton && extraDestinations) {

    showMoreButton.addEventListener("click", function() {

        if (extraDestinations.hidden) {

            extraDestinations.hidden = false;

            showMoreButton.textContent = "Show Less";

            showMoreButton.setAttribute("aria-expanded", "true");

        } else {

            extraDestinations.hidden = true;

            showMoreButton.textContent = "Show More Destinations";

            showMoreButton.setAttribute("aria-expanded", "false");

        }

    });

}
