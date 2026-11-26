// SIGNUP SYSTEM
const signupForm = document.getElementById("signup-form");

if (signupForm) {
    signupForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirm-password").value;

        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        let users = JSON.parse(localStorage.getItem("users")) || [];

        const existingUser = users.find(user => user.email === email);

        if (existingUser) {
            alert("This email is already registered!");
            return;
        }

        users.push({
            name: name,
            email: email,
            password: password
        });

        localStorage.setItem("users", JSON.stringify(users));

        alert("Account Created Successfully!");

        window.location.href = "login.html";
    });
}


// LOGIN SYSTEM
const loginForm = document.getElementById("login-form");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        let users = JSON.parse(localStorage.getItem("users")) || [];

        const user = users.find(
            user => user.email === email && user.password === password
        );

        if (user) {
            localStorage.setItem("loggedInUser", JSON.stringify(user));

            alert("Login Successful! Welcome " + user.name);

            window.location.href = "index.html";
        } else {
            alert("Invalid Email or Password!");
        }
    });
}
// LOGOUT SYSTEM
function logout() {
    localStorage.removeItem("loggedInUser");

    alert("Logged Out Successfully!");

    window.location.href = "login.html";
}
// MY ACCOUNT SYSTEM

const accountName = document.getElementById("account-name");
const accountEmail = document.getElementById("account-email");

if (accountName && accountEmail) {
    const loggedInUser = JSON.parse(
        localStorage.getItem("loggedInUser")
    );

    if (loggedInUser) {
        accountName.innerText = loggedInUser.name;
        accountEmail.innerText = loggedInUser.email;
    } else {
        alert("Please Login First!");
        window.location.href = "login.html";
    }
}