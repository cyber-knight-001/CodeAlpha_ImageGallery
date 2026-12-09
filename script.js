const images = [
    {
        title: "Beatiful Nature",
        category: "Nature",
        src: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8"
    },
    {
        title: "City Architecture",
        category: "Architecture",
        src: "https://www.google.com/imgres?q=city%20architecture&imgurl=https%3A%2F%2Flookaside.instagram.com%2Fseo%2Fgoogle_widget%2Fcrawler%2F%3Fmedia_id%3D3926382465126838834&imgrefurl=https%3A%2F%2Fwww.instagram.com%2Fp%2FDZ9UAyWNTIy%2F&docid=gJvjJkPaMvATlM&tbnid=6gMdneD1DqkYwM&vet=12ahUKEwjs6Jeb38OYAxU8YUEAHf8qByUQnPAOegUIugIQAA..i&w=2342&h=1535&hcb=2&ved=2ahUKEwjs6Jeb38OYAxU8YUEAHf8qByUQnPAOegUIugIQAA"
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

    imageList.forEach((image) => {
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
