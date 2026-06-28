if (form.website.value !== "") {
    // likely bot, ignore submission
    return;
}
if (message.length < 10) {
    alert("Message too short");
    return;
}

if (!email.includes("@")) {
    alert("Invalid email")
    return;
}

let lastSubmitTime = 0;

form.addEventListener("submit", (e) => {
    const now = Date.now();

    if (now - lastSubmitTime < 5000) {
        e.preventDefault();
        alert("Please wait before sending another message.")
        return;
    }

    lastSubmitTime = now;
});