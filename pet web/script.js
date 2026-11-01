
/* =========================================
   WINGS & WHISKERS - COMMON JAVASCRIPT
   ========================================= */


/* ===============================
   HOME PAGE
   =============================== */

function viewPets() {

    alert("Welcome! Let's find your perfect pet.");

    window.location.href = "pets.html";
}


/* ===============================
   WISHLIST DATA
   =============================== */

let wishlist =
    JSON.parse(localStorage.getItem("wishlist")) || [];


/* ===============================
   UPDATE WISHLIST COUNT
   =============================== */

function updatewishlistCount() {

    const count =
        document.getElementById("wishlist-count");

    if (count) {

        count.textContent = wishlist.length;

    }
}


/* ===============================
   TOGGLE WISHLIST
   =============================== */

function togglewishlist(button) {

    const card = button.closest("td");

    if (!card) {
        return;
    }


    const nameElement =
        card.querySelector("h3");

    const imageElement =
        card.querySelector("img");

    const paragraphs =
        card.querySelectorAll("p");


    if (!nameElement || !imageElement) {
        return;
    }


    const name =
        nameElement.textContent.trim();

    const image =
        imageElement.getAttribute("src");


    let type = "";
    let age = "";


    /* GET TYPE */

    if (paragraphs.length >= 1) {

        type =
            paragraphs[0].textContent
                .replace("Type:", "")
                .trim();

    }


    /* GET AGE */

    if (paragraphs.length >= 2) {

        age =
            paragraphs[1].textContent
                .replace("Age:", "")
                .trim();

    }


    /* CHECK WHETHER PET ALREADY EXISTS */

    const existingIndex =
        wishlist.findIndex(function (pet) {

            return pet.name === name;

        });


    /* ===============================
       REMOVE FROM WISHLIST
       =============================== */

    if (existingIndex !== -1) {

        wishlist.splice(existingIndex, 1);

        button.innerHTML = "♡";

        button.classList.remove("active");

    }


    /* ===============================
       ADD TO WISHLIST
       =============================== */

    else {

        wishlist.push({

            name: name,

            type: type,

            age: age,

            image: image

        });


        button.innerHTML = "♥";

        button.classList.add("active");

    }


    /* SAVE TO LOCAL STORAGE */

    localStorage.setItem(
        "wishlist",
        JSON.stringify(wishlist)
    );


    /* UPDATE HEADER COUNT */

    updatewishlistCount();

}


/* ===============================
   RESTORE HEARTS
   =============================== */

function restorewishlist() {

    const buttons =
        document.querySelectorAll(".wishlist");


    buttons.forEach(function (button) {

        const card =
            button.closest("td");


        if (!card) {
            return;
        }


        const nameElement =
            card.querySelector("h3");


        if (!nameElement) {
            return;
        }


        const name =
            nameElement.textContent.trim();


        const exists =
            wishlist.some(function (pet) {

                return pet.name === name;

            });


        if (exists) {

            button.innerHTML = "♥";

            button.classList.add("active");

        }

        else {

            button.innerHTML = "♡";

            button.classList.remove("active");

        }

    });

}


/* ===============================
   PAGE LOAD
   =============================== */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        updatewishlistCount();

        restorewishlist();


        /* ===============================
           ACTIVE NAVIGATION
           =============================== */

        const currentPage =
            window.location.pathname
                .split("/")
                .pop();


        const navLinks =
            document.querySelectorAll("nav a");


        navLinks.forEach(function (link) {

            const linkPage =
                link.getAttribute("href");


            if (linkPage === currentPage) {

                link.classList.add("active");

            }

        });

    }
);


/* =========================================
   ADOPT PAGE
   ========================================= */

function proceedToAdoption() {

    window.location.href =
        "adoptionform.html";

}
document.addEventListener("DOMContentLoaded", function () {

    const petDetails = document.getElementById("petDetails");

    const selectedPet =
        JSON.parse(localStorage.getItem("selectedPet"));


    // If no pet is selected
    if (!selectedPet) {

        petDetails.innerHTML = `
            <h3>No pet selected 🐾</h3>
            <p>Please go back and select a pet.</p>
        `;

        return;
    }


    // Show ONLY the selected pet
    petDetails.innerHTML = `

        <div class="image-box">

            <img src="${selectedPet.image}"
                 alt="${selectedPet.name}">

        </div>

        <h3>${selectedPet.name}</h3>

        <p>
            <b>Type:</b> ${selectedPet.type}
        </p>

        <p>
            <b>Age:</b> ${selectedPet.age}
        </p>

        <p>
            ${selectedPet.description}
        </p>

    `;

});
function selectPet(name, image, type, age, description) {

    const pet = {

        name: name,
        image: image,
        type: type,
        age: age,
        description: description

    };


    localStorage.setItem(
        "selectedPet",
        JSON.stringify(pet)
    );


    window.location.href = "adopt.html";
}

/* =========================================
   ADOPTION APPLICATION FORM
   ========================================= */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        const form =
            document.getElementById("adoptionForm");


        if (!form) {
            return;
        }


        form.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();


                /* Browser validation */

                if (!form.checkValidity()) {

                    form.reportValidity();

                    return;

                }


                /* SUCCESS MESSAGE */

                let message =
                    document.querySelector(
                        ".success-message"
                    );


                if (!message) {

                    message =
                        document.createElement("div");

                    message.className =
                        "success-message";

                    message.textContent =
                        "✓ Your adoption application has been submitted successfully!";


                    form.parentNode.insertBefore(
                        message,
                        form
                    );

                }


                message.style.display =
                    "block";


                /* SAVE APPLICATION */

                const formData =
                    new FormData(form);


                const application = {};


                formData.forEach(
                    function (value, key) {

                        application[key] = value;

                    }
                );


                localStorage.setItem(
                    "adoptionApplication",
                    JSON.stringify(application)
                );


                /* SCROLL TO MESSAGE */

                message.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });


                /* CLEAR FORM */

                setTimeout(
                    function () {

                        form.reset();

                    },
                    500
                );

            }
        );


        /* RESET BUTTON */

        const resetButton =
            form.querySelector(
                'button[type="reset"]'
            );


        if (resetButton) {

            resetButton.addEventListener(
                "click",
                function () {

                    const message =
                        document.querySelector(
                            ".success-message"
                        );


                    if (message) {

                        message.style.display =
                            "none";

                    }

                }
            );

        }

    }
);


/* =========================================
   CONTACT FORM
   ========================================= */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        const contactForm =
            document.getElementById(
                "contactForm"
            );


        const successMessage =
            document.getElementById(
                "successMessage"
            );


        if (!contactForm) {
            return;
        }


        contactForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();


                /* Browser validation */

                if (!contactForm.checkValidity()) {

                    contactForm.reportValidity();

                    return;

                }


                /* GET VALUES */

                const name =
                    document.getElementById(
                        "name"
                    ).value;


                const email =
                    document.getElementById(
                        "email"
                    ).value;


                const phone =
                    document.getElementById(
                        "phone"
                    ).value;


                const subject =
                    document.getElementById(
                        "subject"
                    ).value;


                const message =
                    document.getElementById(
                        "message"
                    ).value;


                /* CONTACT MESSAGE */

                const contactMessage = {

                    name: name,

                    email: email,

                    phone: phone,

                    subject: subject,

                    message: message,

                    date:
                        new Date()
                            .toLocaleString()

                };


                let messages =
                    JSON.parse(
                        localStorage.getItem(
                            "contactMessages"
                        )
                    ) || [];


                messages.push(
                    contactMessage
                );


                localStorage.setItem(
                    "contactMessages",
                    JSON.stringify(messages)
                );


                /* SUCCESS MESSAGE */

                if (successMessage) {

                    successMessage.style.display =
                        "block";


                    successMessage.textContent =
                        "✓ Thank you, " +
                        name +
                        "! Your message has been sent successfully.";


                    successMessage.scrollIntoView({
                        behavior: "smooth",
                        block: "center"
                    });

                }


                /* CLEAR FORM */

                contactForm.reset();


                /* HIDE MESSAGE */

                setTimeout(
                    function () {

                        if (successMessage) {

                            successMessage.style.display =
                                "none";

                        }

                    },
                    5000
                );

            }
        );

    }
);
/* =================================
   WINGS & WHISKERS
   SERVICES PAGE JAVASCRIPT
================================= */


/* ===============================
   SCROLL TO SERVICES
================================ */

function scrollToServices() {

    const services = document.getElementById("services");

    if (services) {
        services.scrollIntoView({
            behavior: "smooth"
        });
    }
}


/* ===============================
   SERVICE INFORMATION
================================ */

const serviceInformation = {

    "Pet Adoption":
        "Find a loving companion and give a pet a safe and happy forever home.",

    "Adoption Support":
        "Our adoption support helps you understand the adoption process and choose the right pet for your family.",

    "Pet Grooming":
        "Regular grooming helps your pet stay clean, comfortable, and healthy.",

    "Vaccination Care":
        "Vaccination is an important part of responsible pet care. Always consult a qualified veterinarian for your pet's healthcare needs.",

    "Foster Care":
        "Foster care gives pets a temporary safe home while they wait for their forever family.",

    "Pet Care Guidance":
        "Learn helpful tips about feeding, grooming, exercise, safety, and responsible pet ownership."
};


/* ===============================
   LEARN MORE
================================ */

function showService(serviceName) {

    const message = serviceInformation[serviceName];

    if (message) {

        alert(
            serviceName +
            "\n\n" +
            message
        );
    }
}


/* ===============================
   CONTACT US
================================ */

function contactUs() {

    window.location.href = "contact.html";
}


/* ===============================
   FIND YOUR PET
================================ */

function goToPets() {

    window.location.href = "pets.html";
}


/* ===============================
   WISHLIST COUNT
================================ */

function updateWishlistCount() {

    let wishlist =
        JSON.parse(
            localStorage.getItem("wishlist")
        ) || [];

    const count =
        document.getElementById("wishlist-count");

    if (count) {
        count.textContent = wishlist.length;
    }
}


/* ===============================
   PAGE LOAD
================================ */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        updateWishlistCount();

    }
);




document.addEventListener("DOMContentLoaded", function () {

    const categoryLinks = document.querySelectorAll("[data-category-link]");

    categoryLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const category = link.dataset.categoryLink;

            // Keep normal navigation to the selected category.
            if (category === "dogs" ||
                category === "cats" ||
                category === "birds") {

                link.href = "pets.html#" + category;
            }

        });

    });

});
