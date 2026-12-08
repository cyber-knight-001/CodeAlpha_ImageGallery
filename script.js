const images = [
    {
        title: "Beatiful Nature",
        category: "Nature",
        src: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8"
    },
    {
        title: "City Architecture",
        category: "Architecture",
        src: "https://images.unsplash.com/photo-151181966892-d7d671e672a2"
    },
    {
        title: "Mountain Landscape",
        category: "Nature",
        src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b"
    },
    {
        title: "Creative Art",
        category: "Art",
        src: "https://images.unsplash.com/photo-1541961017774-22349e4a1262"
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
    }
];

const gallery = document.getElementById("gallery");

const filterButtons = document.querySelectorAll(".filter-btn");

function displaImages(imageList) {
    gallery.innerHTML = "";

    images.forEach((image) => {
    const img = document.createElement("img")
    img.src = image.src;
    img.alt = image.title;
    gallery.appendChild(img);
});
}

displaImages(images)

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
