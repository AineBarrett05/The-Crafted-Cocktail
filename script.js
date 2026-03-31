
function showCocktail() {
    var cocktails = [
        {
            name: "Citrus Sparkler",
            description: "A fresh blend of lemon, lime, mint, and sparkling soda.",
            image: "images/mojito.jpg"
        },
        {
            name: "Berry Bliss Martini",
            description: "A smooth mix of berries with a refreshing citrus finish.",
            image: "images/berry.jpg"
        },
        {
            name: "Golden Sunset",
            description: "A tropical drink with orange, pineapple, and a golden glow.",
            image: "images/sunset.jpg"
        }
    ];

    var randomIndex = Math.floor(Math.random() * cocktails.length);
    var drink = cocktails[randomIndex];

    var dailyText = document.getElementById("daily-cocktail");
    var dailyImage = document.getElementById("daily-image");

    if (dailyText) {
        dailyText.innerHTML =
            "Today's featured drink is the " + drink.name + " - " + drink.description;
    }

    if (dailyImage) {
        dailyImage.src = drink.image;
        dailyImage.alt = drink.name;
    }
}

var images = [
    "images/bar.jpg",
    "images/three.jpg",
    "images/bartender.jpg"
];

var currentImage = 0;

function showImage() {
    var carouselImage = document.getElementById("carousel-image");

    if (carouselImage) {
        carouselImage.src = images[currentImage];
    }
}

function nextImage() {
    currentImage = currentImage + 1;

    if (currentImage >= images.length) {
        currentImage = 0;
    }

    showImage();
}

function previousImage() {
    currentImage = currentImage - 1;

    if (currentImage < 0) {
        currentImage = images.length - 1;
    }

    showImage();
}
window.onload = function () {
    if (document.getElementById("carousel-image")) {
        setInterval(nextImage, 3000);
    }
};

function getRandomCocktail() {
    var safeCocktails = [
        "Margarita",
        "Mojito",
        "Cosmopolitan",
        "Old Fashioned",
        "Daiquiri",
        "Negroni",
        "Martini",
        "Whiskey Sour"
    ];

    var randomIndex = Math.floor(Math.random() * safeCocktails.length);
    var selectedCocktail = safeCocktails[randomIndex];

    fetch("https://www.thecocktaildb.com/api/json/v1/1/search.php?s=" + selectedCocktail)
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {
            var drink = data.drinks[0];

            var apiName = document.getElementById("api-name");
            var apiImage = document.getElementById("api-image");
            var apiCategory = document.getElementById("api-category");
            var apiGlass = document.getElementById("api-glass");
            var apiInstructions = document.getElementById("api-instructions");

            if (apiName) {
                apiName.innerHTML = drink.strDrink;
            }

            if (apiImage) {
                if (drink.strDrinkThumb) {
                    apiImage.src = drink.strDrinkThumb;
                } else {
                    apiImage.src = "images/berry.jpg";
                }
                apiImage.alt = drink.strDrink;
            }

            if (apiCategory) {
                apiCategory.innerHTML = "Category: " + drink.strCategory;
            }

            if (apiGlass) {
                apiGlass.innerHTML = "Served in: " + drink.strGlass;
            }

            if (apiInstructions) {
                apiInstructions.innerHTML = "How to make it: " + drink.strInstructions;
            }
        })
        .catch(function () {
            var apiName = document.getElementById("api-name");
            if (apiName) {
                apiName.innerHTML = "Sorry, could not load cocktail.";
            }
        });
}

function validateForm() {
    var name = document.getElementById("name");
    var email = document.getElementById("email");
    var phone = document.getElementById("phone");
    var date = document.getElementById("date");
    var time = document.getElementById("time");
    var guests = document.getElementById("guests");
    var event = document.getElementById("event");
    var terms = document.getElementById("terms");
    var message = document.getElementById("form-message");

    if (!name || !email || !phone || !date || !time || !guests || !event || !terms || !message) {
        return false;
    }

    if (
        name.value === "" ||
        email.value === "" ||
        phone.value === "" ||
        date.value === "" ||
        time.value === "" ||
        guests.value === "" ||
        event.value === ""
    ) {
        message.innerHTML = "Please complete all required booking details.";
        return false;
    }

    if (terms.checked === false) {
        message.innerHTML = "Please agree to be contacted about your booking request.";
        return false;
    }

    message.innerHTML = "Thank you. Your booking request has been submitted successfully.";
    return false;
}