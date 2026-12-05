const darkModeButton = document.getElementById("DarkModeButton");

darkModeButton.addEventListener("click", function () {

    document.body.classList.toggle("light-mode");

    const isLightMode = document.body.classList.contains("light-mode");

    darkModeButton.setAttribute("aria-checked", !isLightMode);

});