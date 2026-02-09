let images = [];
let currentIndex = 0;
function updatecount() {
    document.getElementById("count").innerText =
        (currentIndex + 1) + " / " + images.length;
}
function showFull(src) {
    images = Array.from(document.querySelectorAll(".gallery-img"))
                  .map(img => img.src);

    currentIndex = images.indexOf(src);

    document.getElementById("fullImg").src = src;
    document.getElementById("popup").style.display = "flex";

    updatecount(); 
}
document.getElementById("prev").onclick = function () {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    document.getElementById("fullImg").src = images[currentIndex];
    updatecount(); 
};
document.getElementById("next").onclick = function () {
    currentIndex = (currentIndex + 1) % images.length;
    document.getElementById("fullImg").src = images[currentIndex];
    updatecount(); 
};
document.getElementById("popup").onclick = function (e) {
    if (e.target.id === "popup") {
        popup.style.display = "none";
    }
};