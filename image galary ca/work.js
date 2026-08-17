const galleryImages = document.querySelectorAll(".gallery img");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-img");

const closeBtn = document.querySelector(".close");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

let currentIndex = 0;

// Open Lightbox
galleryImages.forEach((img, index) => {

    img.addEventListener("click", () => {

        currentIndex = index;
        showImage();

        lightbox.style.display = "flex";

    });

});

// Display Image
function showImage() {

    lightboxImage.src = galleryImages[currentIndex].src;

}

// Next Image
nextBtn.onclick = () => {

    currentIndex++;

    if (currentIndex >= galleryImages.length) {

        currentIndex = 0;

    }

    showImage();

};

// Previous Image
prevBtn.onclick = () => {

    currentIndex--;

    if (currentIndex < 0) {

        currentIndex = galleryImages.length - 1;

    }

    showImage();

};

// Close Lightbox
closeBtn.onclick = () => {

    lightbox.style.display = "none";

};

// Close by clicking outside
lightbox.onclick = (e) => {

    if (e.target === lightbox) {

        lightbox.style.display = "none";

    }

};

// Filter Images
function filterImages(category) {

    const images = document.querySelectorAll(".image");

    images.forEach(image => {

        if (category === "all") {

            image.style.display = "block";

        }

        else if (image.classList.contains(category)) {

            image.style.display = "block";

        }

        else {

            image.style.display = "none";

        }

    });

}