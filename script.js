
/* =====================================
   FIXORA - JAVASCRIPT
   STEP 5 - WEBSITE FUNCTIONALITY
===================================== */


/* 1. WEBSITE LOADED MESSAGE */

document.addEventListener("DOMContentLoaded", function () {

    console.log("FIXORA Website Loaded Successfully!");


    /* 2. DARK MODE */

    const themeButton = document.createElement("button");

    themeButton.textContent = "🌙 Dark Mode";
    themeButton.className = "theme-button";
    themeButton.type = "button";

    document.querySelector("header").appendChild(themeButton);

    themeButton.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            themeButton.textContent = "☀️ Light Mode";
        } else {
            themeButton.textContent = "🌙 Dark Mode";
        }

    });


    /* 3. MOBILE NAVIGATION */

    const navigation = document.querySelector("nav");

    const menuButton = document.createElement("button");

    menuButton.textContent = "☰ Menu";
    menuButton.className = "menu-button";
    menuButton.type = "button";

    document.querySelector("header").insertBefore(
        menuButton,
        navigation
    );

    menuButton.addEventListener("click", function () {

        navigation.classList.toggle("show-menu");

    });

    navigation.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navigation.classList.remove("show-menu");

        });

    });


    /* 4. SERVICE PRICE ESTIMATOR */

    const priceSection = document.createElement("section");

    priceSection.className = "price-estimator";

    priceSection.innerHTML = `
        <p class="tagline">PLAN YOUR SERVICE</p>

        <h2>Smart Price Estimator</h2>

        <p>Select a service to view its estimated price.</p>

        <select id="serviceType">
            <option value="">Choose a service</option>
            <option value="499">Electrical Repair</option>
            <option value="399">Plumbing</option>
            <option value="599">AC Service</option>
            <option value="799">Home Cleaning</option>
        </select>

        <h3 id="estimatedPrice">Estimated Price: ₹0</h3>

        <p class="price-note">
            These are sample prices for demonstration.
        </p>
    `;

    const serviceSection = document.querySelector(".services-preview");

    if (serviceSection) {

        serviceSection.insertAdjacentElement(
            "afterend",
            priceSection
        );

    }

    const serviceType = document.getElementById("serviceType");

    if (serviceType) {

        serviceType.addEventListener("change", function () {

            const price = serviceType.value || 0;

            document.getElementById("estimatedPrice").textContent =
                "Estimated Price: ₹" + price;

        });

    }


    /* 5. FAQ ACCORDION */

    document.querySelectorAll(".faq-question").forEach(function (question) {

        question.addEventListener("click", function () {

            const answer = question.nextElementSibling;

            if (answer) {

                answer.classList.toggle("faq-open");

            }

        });

    });


    /* 6. BOOKING FORM VALIDATION */

    const bookingForm = document.getElementById("bookingForm");

    if (bookingForm) {

        bookingForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const customerName =
                document.getElementById("customerName").value.trim();

            const customerEmail =
                document.getElementById("customerEmail").value.trim();

            const customerService =
                document.getElementById("customerService").value;

            if (!customerName || !customerEmail || !customerService) {

                alert("Please fill all required fields.");

                return;

            }

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)) {

                alert("Please enter a valid email address.");

                return;

            }

            alert(
                "Thank you " + customerName +
                "! Your demo booking request has been received."
            );

            bookingForm.reset();

        });

    }


    /* 7. CONTACT FORM VALIDATION */

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.getElementById("contactName").value.trim();

            const email = document.getElementById("contactEmail").value.trim();

            const message =
                document.getElementById("contactMessage").value.trim();

            if (!name || !email || !message) {

                alert("Please complete all fields.");

                return;

            }

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

                alert("Please enter a valid email address.");

                return;

            }

            alert("Thank you! Your demo message has been submitted.");

            contactForm.reset();

        });

    }


    /* 8. CURRENT YEAR IN FOOTER */

    const footer = document.querySelector("footer");

    if (footer) {

        const yearText = footer.querySelector(".copyright-year");

        if (yearText) {

            yearText.textContent = new Date().getFullYear();

        }

    }

});
