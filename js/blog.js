const buttons = document.querySelectorAll(".read-more");

buttons.forEach(button => {

    button.addEventListener("click", function () {

        const extraText = this.parentElement.querySelector(".extra-content");

        extraText.classList.toggle("d-none");

        if (extraText.classList.contains("d-none")) {
            this.innerText = "Read More";
        } else {
            this.innerText = "Show Less";
        }

    });

});