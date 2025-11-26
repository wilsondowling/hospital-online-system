/* --------------------------------------------------
   PRELOADER
-------------------------------------------------- */
window.onload = () => {
    setTimeout(() => {
        document.getElementById("loader").style.display = "none";
    }, 1200);
};


/* --------------------------------------------------
   THEME TOGGLE (DARK / LIGHT MODE)
-------------------------------------------------- */
document.getElementById("theme-toggle").addEventListener("click", () => {
    document.body.classList.toggle("dark");

    // Toggle icon
    let btn = document.getElementById("theme-toggle");
    btn.innerText = document.body.classList.contains("dark") ? "☀️" : "🌙";
});


/* --------------------------------------------------
   SWITCH BETWEEN SIGN-IN / SIGN-UP
-------------------------------------------------- */
function toggleAuth(mode) {
    if (mode === "signup") {
        document.getElementById("sign-in-box").style.display = "none";
        document.getElementById("sign-up-box").style.display = "block";
        document.getElementById("auth-title").innerText = "Sign Up";
    } else {
        document.getElementById("sign-in-box").style.display = "block";
        document.getElementById("sign-up-box").style.display = "none";
        document.getElementById("auth-title").innerText = "Sign In";
    }
}


/* --------------------------------------------------
   SIGN UP SYSTEM
-------------------------------------------------- */
function signUp() {
    let name = document.getElementById("su-name").value;
    let email = document.getElementById("su-email").value;
    let password = document.getElementById("su-password").value;

    if (!name || !email || !password) return alert("Please fill all fields");

    if (localStorage.getItem(email)) {
        alert("User already exists!");
        return;
    }

    let user = { name, email, password, appointments: [] };
    localStorage.setItem(email, JSON.stringify(user));

    alert("Account created! Please sign in.");
    toggleAuth('signin');
}


/* --------------------------------------------------
   SIGN IN SYSTEM
-------------------------------------------------- */
function signIn() {
    let email = document.getElementById("si-email").value;
    let password = document.getElementById("si-password").value;

    let saved = localStorage.getItem(email);

    if (!saved) {
        alert("No account found!");
        return;
    }

    let user = JSON.parse(saved);

    if (user.password !== password) {
        alert("Incorrect password!");
        return;
    }

    localStorage.setItem("loggedUser", email);

    loadDashboard();
}


/* --------------------------------------------------
   LOAD DASHBOARD AFTER LOGIN
-------------------------------------------------- */
function loadDashboard() {
    let email = localStorage.getItem("loggedUser");
    if (!email) return;

    let user = JSON.parse(localStorage.getItem(email));

    document.getElementById("auth-box").style.display = "none";
    document.getElementById("dashboard").style.display = "flex";

    document.getElementById("user-name").innerText = user.name;

    // profile page details
    document.getElementById("p-name").innerText = user.name;
    document.getElementById("p-email").innerText = user.email;

    loadAppointments();
}


/* --------------------------------------------------
   SIDEBAR PAGE NAVIGATION
-------------------------------------------------- */
function openPage(pageName) {
    let pages = document.querySelectorAll(".page");

    pages.forEach(p => p.style.display = "none");

    document.getElementById(pageName).style.display = "block";
}


/* --------------------------------------------------
   BOOK APPOINTMENT
-------------------------------------------------- */
function bookAppointment() {
    let doctor = document.getElementById("doctor").value;
    let date = document.getElementById("date").value;
    let time = document.getElementById("time").value;

    if (!doctor || !date || !time) return alert("Fill out all fields!");

    let email = localStorage.getItem("loggedUser");
    let user = JSON.parse(localStorage.getItem(email));

    user.appointments.push({ doctor, date, time });

    localStorage.setItem(email, JSON.stringify(user));

    alert("Appointment booked successfully!");

    loadAppointments();
}


/* --------------------------------------------------
   LOAD APPOINTMENTS INTO LIST
-------------------------------------------------- */
function loadAppointments() {
    let email = localStorage.getItem("loggedUser");
    let user = JSON.parse(localStorage.getItem(email));

    let list = document.getElementById("appointment-list");
    list.innerHTML = "";

    user.appointments.forEach(a => {
        let li = document.createElement("li");
        li.innerText = ${a.doctor} - ${a.date} at ${a.time};
        list.appendChild(li);
    });
}


/* --------------------------------------------------
   LOGOUT
-------------------------------------------------- */
function logout() {
    localStorage.removeItem("loggedUser");
    location.reload();
}