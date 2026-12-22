
function highlight() {
    let boldElements = document.querySelectorAll("strong");

    for (let i = 0; i < boldElements.length; i++) {
        boldElements[i].style.color = "rgb(0, 128, 0)";
    }
}

function return_normal() {
    let boldElements = document.querySelectorAll("strong");

    for (let i = 0; i < boldElements.length; i++) {
        boldElements[i].style.color = "rgb(0, 0, 0)";
    }
}
