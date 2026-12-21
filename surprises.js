// SURPRISES ROMANTIQUES

const surprises = [
    {
        title: "Un petit mot pour toi 💌",
        message: "Fernando José, même les journées ordinaires deviennent spéciales avec de belles pensées. Aujourd'hui, je voulais simplement te rappeler que tu as une place particulière dans mon cœur. ❤️"
    },
    {
        title: "Pourquoi toi ? ❤️",
        message: "Parce que chaque personne est unique et que tu occupes une place spéciale dans mon histoire. Parce que j'ai envie de partager encore de beaux moments avec toi. 💕"
    },
    {
        title: "Un vœu pour nous 🎁",
        message: "Je nous souhaite beaucoup de bonheur, de complicité, de patience, de respect et surtout encore des milliers de souvenirs à construire ensemble. 💖"
    }
];

function openSurprise(index) {
    const modal = document.getElementById("messageSecret");

    if (!modal || !surprises[index]) return;

    document.getElementById("secretTitle").textContent =
        surprises[index].title;

    document.getElementById("secretText").textContent =
        surprises[index].message;

    modal.hidden = false;
}

function closeSurprise() {
    const modal = document.getElementById("messageSecret");

    if (modal) {
        modal.hidden = true;
    }
}

// COMPTEUR AMOUREUX

// Remplace cette valeur par votre date de rencontre.
// Format : "AAAA-MM-JJ"

const dateRencontre = null;

function updateLoveCounter() {
    const counter = document.getElementById("loveCounter");

    if (!counter) return;

    if (!dateRencontre) {
        counter.textContent =
            "Notre histoire mérite son point de départ ❤️";
        return;
    }

    const startDate = new Date(dateRencontre + "T00:00:00");
    const now = new Date();

    if (Number.isNaN(startDate.getTime()) || startDate > now) {
        counter.textContent = "Vérifie la date de rencontre ❤️";
        return;
    }

    const difference = now - startDate;

    const days = Math.floor(difference / 86400000);
    const hours = Math.floor((difference % 86400000) / 3600000);
    const minutes = Math.floor((difference % 3600000) / 60000);
    const seconds = Math.floor((difference % 60000) / 1000);

    counter.textContent =
        `${days} jours • ${hours} heures • ${minutes} minutes • ${seconds} secondes ❤️`;
}

if (document.getElementById("loveCounter")) {
    updateLoveCounter();
    setInterval(updateLoveCounter, 1000);
}