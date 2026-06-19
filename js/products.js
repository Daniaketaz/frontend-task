let cartCount = 0;

const buttons = document.querySelectorAll(".add-to-cart");

buttons.forEach(button => {

    button.addEventListener("click", function () {

        cartCount++;

        document.getElementById("cartCount").innerText = cartCount;
         alert("Added to cart!");
    });

});