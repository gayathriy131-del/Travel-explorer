function filterPlaces(category) {
    let cards = document.querySelectorAll(".card");

    cards.forEach(function(card) {
        if (category === "All" ||
            card.dataset.category === category) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });

    searchPlaces();
}

let searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", searchPlaces);

function searchPlaces() {
    let value = searchInput.value.toLowerCase();
    let cards = document.querySelectorAll(".card");
    let count = 0;

    cards.forEach(function(card) {
        let name = card.querySelector("h3").textContent.toLowerCase();
        let visible = card.style.display !== "none";

        if (name.includes(value) && visible) {
            card.style.display = "block";
            count++;
        } else {
            card.style.display = "none";
        }
    });

    document.getElementById("noResults").hidden = count !== 0;
}

function showDetails(place) {
    alert("Welcome to " + place +
          "! Get ready to explore this amazing destination.");
}