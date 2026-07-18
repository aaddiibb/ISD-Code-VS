document.addEventListener("DOMContentLoaded", function () {
    console.log("The feature branch JavaScript file is working.");

    const heading = document.querySelector("h1");

    if (heading) {
        heading.addEventListener("click", function () {
            alert("Welcome to the Git and GitHub lab!");
        });
    }
});