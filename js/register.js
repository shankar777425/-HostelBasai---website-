
/* =====================================
   HOSTELHUB REGISTRATION JAVASCRIPT
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const accountOptions = document.querySelectorAll(".account-option");

    const wardenForm = document.getElementById("wardenForm");
    const studentForm = document.getElementById("studentForm");

    const currentYear = document.getElementById("currentYear");


    // Automatic copyright year

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    // Switch between Warden and Student registration

    accountOptions.forEach(function (option) {

        option.addEventListener("click", function () {

            const selectedType = option.dataset.type;

            accountOptions.forEach(function (item) {
                item.classList.remove("active");
            });

            option.classList.add("active");

            wardenForm.hidden = selectedType !== "warden";

            studentForm.hidden = selectedType !== "student";

        });

    });


    // Password validation helper

    function validatePasswords(form, passwordId, confirmPasswordId, message) {

        const password = document.getElementById(passwordId).value;

        const confirmPassword = document.getElementById(confirmPasswordId).value;

        if (password.length < 8) {

            message.textContent = "Password must contain at least 8 characters.";
            message.className = "form-message error";

            return false;

        }

        if (password !== confirmPassword) {

            message.textContent = "Passwords do not match.";
            message.className = "form-message error";

            return false;

        }

        return true;

    }


    // Warden form validation

    wardenForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const message = document.getElementById("wardenMessage");

        message.textContent = "";

        if (!validatePasswords(
            wardenForm,
            "wardenPassword",
            "wardenConfirmPassword",
            message
        )) {
            return;
        }

        message.textContent =
            "Your information passed the basic form checks. Backend registration is not connected yet.";

        message.className = "form-message success";

    });


    // Student form validation

    studentForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const message = document.getElementById("studentMessage");

        message.textContent = "";

        if (!validatePasswords(
            studentForm,
            "studentPassword",
            "studentConfirmPassword",
            message
        )) {
            return;
        }

        message.textContent =
            "Your information passed the basic form checks. Backend registration is not connected yet.";

        message.className = "form-message success";

    });

});
