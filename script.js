const password = document.getElementById("password");
const strengthBar = document.getElementById("strength-bar");
const strengthText = document.getElementById("strength-text");
const crackTime = document.getElementById("crack-time");
const toggle = document.getElementById("toggle");
const submitBtn = document.getElementById("submitBtn");
const container = document.querySelector(".container");
const messageBox = document.getElementById("messageBox");

let currentScore = 0;

password.addEventListener("input", checkStrength);

function checkStrength() {
    let value = password.value;
    let score = 0;

    const length = value.length >= 8;
    const upper = /[A-Z]/.test(value);
    const lower = /[a-z]/.test(value);
    const number = /[0-9]/.test(value);
    const special = /[!@#$%^&*]/.test(value);

    if(length) score++;
    if(upper) score++;
    if(lower) score++;
    if(number) score++;
    if(special) score++;

    currentScore = score;

    updateRequirement("length", length);
    updateRequirement("uppercase", upper);
    updateRequirement("lowercase", lower);
    updateRequirement("number", number);
    updateRequirement("special", special);

    let percent = (score / 5) * 100;
    strengthBar.style.width = percent + "%";

    if(score <= 2){
        setWeakState("⚠ Your password is still weak. Improve it.");
    }
    else if(score <= 4){
        setWeakState("⚠ Almost secure. Add more complexity.");
    }
    else{
        setStrongState();
    }
}

function setWeakState(message){
    strengthBar.style.background = "red";
    container.style.boxShadow = "0 0 25px rgba(255,0,0,0.5)";
    strengthText.innerText = "Weak Password 😟";
    crackTime.innerText = "Can be cracked quickly!";
    messageBox.style.display = "block";
    messageBox.className = "message weak";
    messageBox.innerText = message;
    submitBtn.disabled = true;
}

function setStrongState(){
    strengthBar.style.background = "lime";
    container.style.boxShadow = "0 0 25px rgba(0,255,0,0.5)";
    strengthText.innerText = "Strong Password 💪";
    crackTime.innerText = "Excellent! Very hard to crack.";
    messageBox.style.display = "block";
    messageBox.className = "message strong";
    messageBox.innerText = "✅ Secure password! You can submit.";
    submitBtn.disabled = false;
}

function updateRequirement(id, condition){
    const element = document.getElementById(id);
    element.style.color = condition ? "lime" : "red";
}

toggle.addEventListener("click", function(){
    password.type = password.type === "password" ? "text" : "password";
});

submitBtn.addEventListener("click", function(){
    if(currentScore < 5){
        container.classList.add("shake");
        setTimeout(() => {
            container.classList.remove("shake");
        }, 400);
    } else {
        alert("🎉 Password Successfully Submitted!");
    }
});
