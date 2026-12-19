
const heroVideo = document.getElementById("heroVideo");

const videos = [
    "videos/vid1.mp4",
    "videos/vid2.mp4",
    "videos/vid3.mp4"
];

let currentVideo = 0;

// NEXT VIDEO
document.getElementById("nextBtn").addEventListener("click", () => {
    currentVideo = (currentVideo + 1) % videos.length;
    changeVideo();
});

// PREVIOUS VIDEO
document.getElementById("prevBtn").addEventListener("click", () => {
    currentVideo = (currentVideo - 1 + videos.length) % videos.length;
    changeVideo();
});

// CHANGE VIDEO
function changeVideo() {
    heroVideo.style.opacity = "0";

    setTimeout(() => {
        heroVideo.src = videos[currentVideo];
        heroVideo.load();

        heroVideo.play().catch(error => console.log(error));

        heroVideo.style.opacity = "1";

        document.getElementById("playIcon").innerHTML =
            '<i class="fa-solid fa-pause fa-2x"></i>';

    }, 300);
}

// MUTE / UNMUTE
document.getElementById("muteBtn").addEventListener("click", () => {
    heroVideo.muted = !heroVideo.muted;

    document.getElementById("muteIcon").innerHTML =
        heroVideo.muted
        ? '<i class="fa-solid fa-volume-off fa-2x"></i>'
        : '<i class="fa-solid fa-volume-high fa-2x"></i>';
});

// PLAY / PAUSE
document.getElementById("playBtn").addEventListener("click", () => {
    const playIcon = document.getElementById("playIcon");

    if (heroVideo.paused) {
        heroVideo.play();

        playIcon.innerHTML =
            '<i class="fa-solid fa-pause fa-2x"></i>';

    } else {
        heroVideo.pause();

        playIcon.innerHTML =
            '<i class="fa-solid fa-play fa-2x"></i>';
    }
});

function scrollGallery(direction) {
    const gallery = document.getElementById("imageGallery");

    gallery.scrollBy({
        left: direction * 300,
        behavior: "smooth"
    });
}


const materials = document.querySelectorAll(".typ");
const photos = document.querySelectorAll(".pht");

materials.forEach((material) => {

    material.addEventListener("mouseenter", () => {

        // Remove active class from all material names
        materials.forEach((item) => {
            item.classList.remove("active");
        });

        // Remove active class from all images
        photos.forEach((photo) => {
            photo.classList.remove("active");
        });

        // Activate hovered material
        material.classList.add("active");

        // Find corresponding image
        const target = material.dataset.target;
        const image = document.getElementById(target);

        // Display corresponding image
        image.classList.add("active");

    });

});



const cards = document.querySelectorAll(".video-card");

cards.forEach(card => {

    const video = card.querySelector(".hover-video");

    card.addEventListener("mouseenter", () => {

        card.classList.add("active");

        video.currentTime = 0;

        const playPromise = video.play();

        if (playPromise !== undefined) {
            playPromise.catch(error => {
                console.log("Video playback failed:", error);
            });
        }

    });

    card.addEventListener("mouseleave", () => {

        card.classList.remove("active");

        video.pause();
        video.currentTime = 0;

    });

});
