
/* =====================================
   HOSTELHUB LOGIN JAVASCRIPT
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const accountOptions = document.querySelectorAll(".login-account");

    const loginForm = document.getElementById("loginForm");

    const loginTitle = document.getElementById("loginTitle");

    const loginDescription = document.getElementById("loginDescription");

    const loginMessage = document.getElementById("loginMessage");

    const loginPassword = document.getElementById("loginPassword");

    const togglePassword = document.getElementById("togglePassword");

    const currentYear = document.getElementById("currentYear");

    const forgotPassword = document.getElementById("forgotPassword");


    let selectedRole = "warden";


    // Automatic copyright year

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    // Account type switching

    accountOptions.forEach(function (option) {

        option.addEventListener("click", function () {

            accountOptions.forEach(function (item) {
                item.classList.remove("active");
            });

            option.classList.add("active");

            selectedRole = option.dataset.role;

            const roleDetails = {

                warden: {
                    title: "Warden Login",
                    description: "Sign in to manage your hostel."
                },

                student: {
                    title: "Student Login",
                    description: "Sign in to access your student account."
                },

                admin: {
                    title: "Super Admin Login",
                    description: "Access the HostelHub platform administration."
                }

            };

            loginTitle.textContent = roleDetails[selectedRole].title;

            loginDescription.textContent = roleDetails[selectedRole].description;

            loginMessage.textContent = "";
            loginMessage.className = "login-message";

        });

    });


    // Show and hide password

    togglePassword.addEventListener("click", function () {

        const isPassword = loginPassword.type === "password";

        loginPassword.type = isPassword ? "text" : "password";

        togglePassword.textContent = isPassword ? "Hide" : "Show";

        togglePassword.setAttribute(
            "aria-label",
            isPassword ? "Hide password" : "Show password"
        );

    });


    // Login form validation

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();

        const password = loginPassword.value;

        loginMessage.textContent = "";

        loginMessage.className = "login-message";


        if (!email || !password) {

            loginMessage.textContent = "Please enter your email and password.";

            loginMessage.classList.add("error");

            return;

        }


        if (password.length < 8) {

            loginMessage.textContent = "Password must contain at least 8 characters.";

            loginMessage.classList.add("error");

            return;

        }


        loginMessage.textContent =
            "Form validation successful. Backend authentication is not connected yet.";

        loginMessage.classList.add("success");

    });


    // Forgot password placeholder

    forgotPassword.addEventListener("click", function (event) {

        event.preventDefault();

        loginMessage.textContent =
            "Password recovery will be available after backend integration.";

        loginMessage.className = "login-message error";

    });

});
