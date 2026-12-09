const images = [
    {
        title: "Beatiful Nature",
        category: "Nature",
        src: "assets/nature/nature1.jpg"
    },
    {
        title: "City Architecture",
        category: "Architecture",
        src: "assets/arch/city9.jpg"
    },
    {
        title: "Mountain Landscape",
        category: "Nature",
        src: "assets/nature/nature7.jpg"
    },
    {
        title: "Creative Art",
        category: "Art",
        src: "assets/art/art1.jpg"
    },
    {
        title: "Urban Life",
        category: "People",
        src: "https://images.unsplash.com/photo-1517841905240-472988babdf9"
    },
    {
        title: "Mordern Building",
        category: "Architecture",
        src: "https://images.unsplash.com/photo-1487958449943-2429e8be8625"
    },
    {
        title: "Beatiful Nature",
        category: "Nature",
        src: "assets/nature/nature2.jpg"
    },
    {
        title: "City Architecture",
        category: "Architecture",
        src: "assets/arch/arch2.jpg"
    },
    {
        title: "Mountain Landscape",
        category: "Nature",
        src: "assets/nature/nature3.jpg"
    },
    {
        title: "Creative Art",
        category: "Art",
        src: "assets/art/art2.jpg"
    },
    {
        title: "Urban Life",
        category: "People",
        src: "assets/people/people1.jpg"
    },
    {
        title: "Mordern Building",
        category: "Architecture",
        src: "assets/arch/arch1.jpg"
    },
    {
        title: "Beatiful Nature",
        category: "Nature",
        src: "assets/nature/nature3.jpg"
    },
    {
        title: "City Architecture",
        category: "Architecture",
        src: "assets/arch/arch3.jpg"
    },
    {
        title: "Mountain Landscape",
        category: "Nature",
        src: "assets/nature/nature4.jpg"
    },
    {
        title: "Creative Art",
        category: "Art",
        src: "assets/art/art3.jpg"
    },
    {
        title: "Urban Life",
        category: "People",
        src: "assets/people/people2.jpg"
    },
    {
        title: "Mordern Building",
        category: "Architecture",
        src: "assets/arch/arch4.jpg"
    },
    {
        title: "Beatiful Nature",
        category: "Nature",
        src: "assets/nature/nature6.jpg"
    },
    {
        title: "City Architecture",
        category: "Architecture",
        src: "assets/arch/arch6.jpg"
    },
    {
        title: "Mountain Landscape",
        category: "Nature",
        src: "assets/nature/nature5.jpg"
    },
    {
        title: "Creative Art",
        category: "Art",
        src: "assets/art/art4.jpg"
    },
    {
        title: "Urban Life",
        category: "People",
        src: "assets/people/people3.jpg"
    },
    {
        title: "Mordern Building",
        category: "Architecture",
        src: "assets/arch/arch5.jpg"
    }
];

const gallery = document.getElementById("gallery");

const filterButtons = document.querySelectorAll(".filter-btn");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");

const closeBtn = document.getElementById("closeBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn")

let currentIndex = 0;

function displaImages(imageList) {
    gallery.innerHTML = "";

    imageList.forEach((image) => {
    const img = document.createElement("img")
    img.src = image.src;
    img.alt = image.title;
    img.addEventListener("click", () => {
        currentIndex = images.indexOf(image);
        openLightbox(currentIndex);
    });
    gallery.appendChild(img);
});
}

displaImages(images)

function openLightbox(index) {
    currentIndex = index;

    lightboxImage.src =images[currentIndex].src;
    lightboxImage.alt = images[currentIndex].title
    lightbox.classList.add("active");
}

function closeLightbox() {
    lightbox.classList.remove("active")
}

function showNextImage() {
    currentIndex++;

    if (currentIndex >= images.length) {
        currentIndex = 0;
    }
    openLightbox(currentIndex);
}

function showPreviousImage() {
    currentIndex--;
     if (currentIndex < 0) {
        currentIndex = images.length - 1;
     }
     openLightbox(currentIndex);
}

closeBtn.addEventListener("click", closeLightbox);
nextBtn.addEventListener("click", showNextImage);
prevBtn.addEventListener("click", showPreviousImage);

filterButtons.forEach((button) => {

    button.addEventListener("click", () => {
        const category = button.dataset.category;

        const filteredImages = category === "All"
            ? images 
            :images.filter((image) => image.category === category);

        displaImages(filteredImages);

        filterButtons.forEach((btn) => {
            btn.classList.remove("active");
        })

        button.classList.add("active");
    });
});
