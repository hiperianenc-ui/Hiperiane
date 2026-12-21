// GALERIE PHOTOS
const photoForm = document.getElementById("photoForm");

if (photoForm) {
    const photoInput = document.getElementById("photoInput");
    const photoTitle = document.getElementById("photoTitle");
    const photoDescription = document.getElementById("photoDescription");
    const photoGallery = document.getElementById("photoGallery");

    let photos = JSON.parse(localStorage.getItem("ourMemoriesPhotos")) || [];

    function displayPhotos() {
        photoGallery.innerHTML = "";

        photos.forEach((photo, index) => {
            const card = document.createElement("div");
            card.className = "photo-card";

            const image = document.createElement("img");
            image.src = photo.image;
            image.alt = photo.title;

            const title = document.createElement("h3");
            title.textContent = photo.title;

            const description = document.createElement("p");
            description.textContent = photo.description;

            const button = document.createElement("button");
            button.className = "delete-photo";
            button.textContent = "Supprimer";

            button.onclick = () => {
                if (confirm("Supprimer ce souvenir ?")) {
                    photos.splice(index, 1);
                    localStorage.setItem("ourMemoriesPhotos", JSON.stringify(photos));
                    displayPhotos();
                }
            };

            card.append(image, title, description, button);
            photoGallery.appendChild(card);
        });

        if (photos.length === 0) {
            photoGallery.textContent = "Nos premiers souvenirs arrivent bientôt ❤️";
        }
    }

    photoForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const file = photoInput.files[0];

        if (!file || !file.type.startsWith("image/")) {
            alert("Choisis une image valide.");
            return;
        }

        try {
            const bitmap = await createImageBitmap(file);
            const canvas = document.createElement("canvas");
            const ratio = Math.min(1000 / bitmap.width, 1000 / bitmap.height, 1);

            canvas.width = bitmap.width * ratio;
            canvas.height = bitmap.height * ratio;

            canvas.getContext("2d").drawImage(
                bitmap, 0, 0, canvas.width, canvas.height
            );

            const image = canvas.toDataURL("image/jpeg", 0.75);

            photos.unshift({
                image,
                title: photoTitle.value.trim(),
                description: photoDescription.value.trim()
            });

            localStorage.setItem("ourMemoriesPhotos", JSON.stringify(photos));
            displayPhotos();
            photoForm.reset();

            alert("Souvenir ajouté avec amour ❤️");
        } catch (error) {
            alert("Impossible d'enregistrer cette image.");
        }
    });

    displayPhotos();
}


// LETTRES D'AMOUR
const letterForm = document.getElementById("letterForm");

if (letterForm) {
    const titleInput = document.getElementById("letterTitle");
    const contentInput = document.getElementById("letterContent");
    const lettersContainer = document.getElementById("lettersContainer");

    let letters = JSON.parse(localStorage.getItem("ourLoveLetters")) || [];

    function displayLetters() {
        lettersContainer.innerHTML = "";

        letters.forEach((letter, index) => {
            const card = document.createElement("div");
            card.className = "letter-card";

            const envelope = document.createElement("div");
            envelope.textContent = "💌";
            envelope.style.fontSize = "45px";

            const title = document.createElement("h3");
            title.textContent = letter.title;

            const content = document.createElement("p");
            content.textContent = letter.content;
            content.hidden = true;

            const openButton = document.createElement("button");
            openButton.textContent = "Ouvrir ma lettre ❤️";

            openButton.onclick = () => {
                content.hidden = !content.hidden;
                openButton.textContent = content.hidden
                    ? "Ouvrir ma lettre ❤️"
                    : "Refermer ma lettre 💌";
            };

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Supprimer";
            deleteButton.style.marginLeft = "8px";

            deleteButton.onclick = () => {
                if (confirm("Supprimer cette lettre ?")) {
                    letters.splice(index, 1);
                    localStorage.setItem("ourLoveLetters", JSON.stringify(letters));
                    displayLetters();
                }
            };

            card.append(envelope, title, content, openButton, deleteButton);
            lettersContainer.appendChild(card);
        });
    }

    letterForm.addEventListener("submit", (event) => {
        event.preventDefault();

        letters.unshift({
            title: titleInput.value.trim(),
            content: contentInput.value.trim()
        });

        localStorage.setItem("ourLoveLetters", JSON.stringify(letters));

        displayLetters();
        letterForm.reset();

        alert("Ta lettre est bien conservée ❤️");
    });

    displayLetters();
}