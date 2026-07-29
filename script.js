const aboutText = document.getElementById("aboutText");
const readBtn = document.getElementById("readMoreBtn");

readBtn.addEventListener("click", function () {

    aboutText.classList.toggle("show");

    if (aboutText.classList.contains("show")) {
        readBtn.textContent = "Show Less";
    } else {
        readBtn.textContent = "Read More";
    }

});