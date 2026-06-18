// Form Validation
document.getElementById("myForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    document.getElementById("nameError").innerText =
        name.length < 3 ? "Name too short" : "";

    document.getElementById("emailError").innerText =
        email.includes("@") ? "" : "Invalid Email";

    document.getElementById("passwordError").innerText =
        password.length < 6 ? "Password too short" : "";
});

// Animated Counter
let count = 0;
let counter = document.getElementById("counter");

let interval = setInterval(() => {
    count++;
    counter.innerText = count;
    if (count == 100) clearInterval(interval);
}, 50);

// Tabs
function openTab(tabId) {
    document.getElementById("tab1").style.display = "none";
    document.getElementById("tab2").style.display = "none";
    document.getElementById(tabId).style.display = "block";
}

// Drag & Drop
let items = document.querySelectorAll("#dragList li");

items.forEach(item => {
    item.addEventListener("dragstart", dragStart);
});

function dragStart() {
    console.log("Dragging...");
}

// Scroll Progress Bar
window.onscroll = function() {
    let winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    let scrolled = (winScroll / height) * 100;
    document.getElementById("progressBar").style.width = scrolled + "%";
};