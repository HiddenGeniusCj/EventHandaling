let BTN = document.getElementById("BTN");

BTN.addEventListener("click", function() {
    let img = document.createElement("img");
    img.src = "static/image.jpg";
    document.body.appendChild(img);
}