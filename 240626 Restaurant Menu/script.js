const musicBtn = document.getElementById("music-btn");
const music = document.getElementById("music");

musicBtn.addEventListener("click", function(event) {
    event.preventDefault();

    if (music.paused) {
        music.play();
    } else {
        music.pause();
    }
});