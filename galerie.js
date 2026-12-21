// GALERIE OUR MEMORIES

const photoForm = document.getElementById("photoForm");
const photoGallery = document.getElementById("photoGallery");
const galleryTabs = document.querySelectorAll(".gallery-tab");

let currentCategory = "fernando";

function getPhotos() {
    return JSON.parse(localStorage.getItem("ourMemoriesPhotos")) || [];
}

function savePhotos(photos) {
    localStorage.setItem("ourMemoriesPhotos", JSON.stringify(photos));
}

function displayPhotos() {
    if (!photoGallery) return;

    const photos = getPhotos();

    const filteredPhotos = currentCategory === "all"
        ? photos
        : photos.filter(photo =>
            (photo.category || "fernando") === currentCategory
        );

    photoGallery.innerHTML = "";

    if (filteredPhotos.length === 0) {
        photoGallery.innerHTML =
            "<p class='empty-gallery'>Aucune image pour le moment ❤️</p>";
        return;
    }

    filteredPhotos.forEach(photo => {
        const card = document.createElement("article");
        card.className = "photo-card";

        const image = document.createElement("img");
        image.src = photo.image;
        image.alt = photo.title || "Image de la galerie";

        const title = document.createElement("h3");
        title.textContent = photo.title || "Une belle image ❤️";

        const category = document.createElement("p");
        category.textContent =
            photo.category === "romantique"
                ? "🌹 Image romantique"
                : "📸 Photo de Fernando";

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Supprimer";
        deleteButton.className = "delete-photo";

        deleteButton.addEventListener("click", () => {
            const updatedPhotos = getPhotos().filter(
                item => item.id !== photo.id
            );

            savePhotos(updatedPhotos);
            displayPhotos();
        });

        card.append(image, title, category, deleteButton);
        photoGallery.appendChild(card);
    });
}

if (photoForm) {
    photoForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const title = document.getElementById("photoTitle").value.trim();
        const category = document.getElementById("photoCategory").value;
        const file = document.getElementById("photoFile").files[0];

        if (!file || !title) return;

        if (!file.type.startsWith("image/")) {
            alert("Choisis un fichier image.");
            return;
        }

        if (file.size > 2 * 1024 * 1024) {
            alert("L'image ne doit pas dépasser 2 Mo.");
            return;
        }

        const reader = new FileReader();

        reader.onload = function() {
            const photos = getPhotos();

            photos.push({
                id: Date.now().toString(),
                title: title,
                category: category,
                image: reader.result
            });

            try {
                savePhotos(photos);
                photoForm.reset();
                displayPhotos();
                alert("Image ajoutée avec succès ❤️");
            } catch (error) {
                alert("Espace de stockage insuffisant. Essaie une image plus petite.");
            }
        };

        reader.readAsDataURL(file);
    });
}

galleryTabs.forEach(tab => {
    tab.addEventListener("click", () => {
        galleryTabs.forEach(item => item.classList.remove("active"));

        tab.classList.add("active");
        currentCategory = tab.dataset.category;

        displayPhotos();
    });
});

displayPhotos();