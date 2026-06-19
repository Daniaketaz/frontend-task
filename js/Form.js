const form = document.getElementById("contactForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

const errorMsg = document.getElementById("errorMsg");
const successMsg = document.getElementById("successMsg");

form.addEventListener("submit", function (e) {

    e.preventDefault(); 


    errorMsg.classList.add("d-none");
    successMsg.classList.add("d-none");


    if (
        nameInput.value.trim() === "" ||
        emailInput.value.trim() === "" ||
        messageInput.value.trim() === ""
    ) {
        errorMsg.classList.remove("d-none");
        return;
    }


    successMsg.classList.remove("d-none");

  
    nameInput.value = "";
    emailInput.value = "";
    messageInput.value = "";

});