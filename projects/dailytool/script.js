
// Tea database

var teas = {

    "jasmine tea": {
        name: "Jasmine Tea",
        time: 180,
        temperature: "80°C / 176°F",
        color: [188, 166, 106],
        origin: "China",
        flavor: "Floral, delicate and fresh.",
        caffeine: "Usually contains caffeine.",

        history: "Jasmine tea is a traditional Chinese scented tea. Tea leaves absorb the fragrance of fresh jasmine blossoms, creating a delicate balance between floral aroma and the natural flavor of tea.",

        benefits: "When made with green tea, jasmine tea contains naturally occurring antioxidants. Its floral fragrance can also make drinking tea a calming daily ritual."
    },

    "black tea": {
        name: "Black Tea",
        time: 240,
        temperature: "95°C / 203°F",
        color: [137, 67, 35],
        origin: "China, India, Sri Lanka and other regions",
        flavor: "Rich, bold and malty.",
        caffeine: "Contains caffeine.",

        history: "Black tea originated in China and later became an important part of international tea culture. Its leaves are fully oxidized, producing a darker color and a richer flavor.",

        benefits: "Black tea contains polyphenols and caffeine, which can help support alertness."
    },

    "green tea": {
        name: "Green Tea",
        time: 120,
        temperature: "80°C / 176°F",
        color: [157, 178, 98],
        origin: "China, Japan and other regions",
        flavor: "Fresh, grassy and vegetal.",
        caffeine: "Contains caffeine.",

        history: "Green tea has a long history in East Asian tea culture. Unlike black tea, its leaves are heated soon after harvesting to limit oxidation and preserve their fresh character.",

        benefits: "Green tea contains catechins, a group of naturally occurring antioxidant compounds."
    },

    "oolong tea": {
        name: "Oolong Tea",
        time: 180,
        temperature: "90°C / 194°F",
        color: [181, 130, 63],
        origin: "China and Taiwan",
        flavor: "Floral, roasted or fruity.",
        caffeine: "Contains caffeine.",

        history: "Oolong tea is traditionally associated with southeastern China and Taiwan. Its leaves are partially oxidized, creating a wide range of flavors between green and black tea.",

        benefits: "Oolong tea contains polyphenols and caffeine, making it a flavorful source of naturally occurring tea compounds."
    },

    "white tea": {
        name: "White Tea",
        time: 240,
        temperature: "80°C / 176°F",
        color: [218, 194, 132],
        origin: "China",
        flavor: "Soft, subtle and lightly sweet.",
        caffeine: "Contains caffeine.",

        history: "White tea is traditionally associated with Fujian, China. Young leaves and buds are gently withered and dried, allowing their delicate natural flavors to remain.",

        benefits: "White tea contains naturally occurring polyphenols and offers a delicate alternative to stronger-tasting teas."
    },

    "pu-erh tea": {
        name: "Pu-erh Tea",
        time: 180,
        temperature: "95°C / 203°F",
        color: [100, 55, 39],
        origin: "Yunnan, China",
        flavor: "Earthy, woody and mellow.",
        caffeine: "Contains caffeine.",

        history: "Pu-erh tea comes from Yunnan, China. Its history is connected to regional tea trading and aging traditions. Some varieties develop their distinctive flavors through microbial fermentation.",

        benefits: "Pu-erh tea contains caffeine and various tea-derived compounds. Its distinctive earthy flavor offers a different experience from other teas."
    },

    "chamomile tea": {
        name: "Chamomile Tea",
        time: 300,
        temperature: "95°C / 203°F",
        color: [218, 179, 70],
        origin: "Europe and Western Asia",
        flavor: "Gentle, floral and apple-like.",
        caffeine: "Naturally caffeine-free.",

        history: "Chamomile is a flowering herb with a long history of traditional use. Its dried flowers are commonly infused in hot water to create a fragrant herbal drink.",

        benefits: "Chamomile is traditionally enjoyed as a relaxing evening drink. Research into its potential effects on sleep and relaxation is ongoing."
    },

    "hibiscus tea": {
        name: "Hibiscus Tea",
        time: 300,
        temperature: "95°C / 203°F",
        color: [146, 43, 76],
        origin: "Tropical and subtropical regions",
        flavor: "Tart, fruity and refreshing.",
        caffeine: "Naturally caffeine-free.",

        history: "Hibiscus tea is enjoyed in many cultures around the world. Its deep red color comes from the dried calyces of the roselle plant, which release their pigments into hot water.",

        benefits: "Hibiscus contains anthocyanins, natural plant pigments with antioxidant properties."
    }

};


// Timer variables

var currentTea = null;

var totalTime = 0;
var remainingTime = 0;

var countdown = null;

var startColor = [250, 249, 239];


// Find the selected tea

function findTea() {

    var input = document.querySelector("#teaInput");
    var name = input.value.trim().toLowerCase();

    // Allow short names such as jasmine

    if (!teas[name] && teas[name + " tea"]) {
        name = name + " tea";
    }

    if (!teas[name]) {

        document.querySelector("#message").textContent =
            "Try choosing a tea from the suggestions.";

        return;
    }

    clearInterval(countdown);
    countdown = null;

    currentTea = teas[name];

    showPalette(name);

    totalTime = currentTea.time;
    remainingTime = totalTime;

    input.value = currentTea.name;

    document.querySelector("#message").textContent = "";

    document.querySelector("#temperature").textContent =
        currentTea.temperature;

    document.querySelector("#teaName").textContent =
        currentTea.name;

    document.querySelector("#history").textContent =
        currentTea.history;

    document.querySelector("#origin").textContent =
        "Origin: " + currentTea.origin;

    document.querySelector("#flavor").textContent =
        currentTea.flavor;

    document.querySelector("#caffeine").textContent =
        currentTea.caffeine;

    document.querySelector("#benefits").textContent =
        currentTea.benefits;

    document.querySelector("#teaInfo").hidden = false;

    document.querySelector("#status").textContent =
        "Ready to steep?";

    updateTimer();
}


// Start brewing

function startTimer() {

    if (!currentTea) {

        document.querySelector("#message").textContent =
            "Choose your tea first.";

        return;
    }

    if (countdown !== null || remainingTime === 0) {
        return;
    }

    document.querySelector("#status").textContent =
        "Steeping...";

    countdown = setInterval(function() {

        remainingTime = remainingTime - 1;

        updateTimer();

        if (remainingTime <= 0) {

            clearInterval(countdown);
            countdown = null;

            document.querySelector("#status").textContent =
                "Your tea is ready!";
        }

    }, 1000);
}


// Pause brewing

function pauseTimer() {

    if (countdown === null) {
        return;
    }

    clearInterval(countdown);
    countdown = null;

    document.querySelector("#status").textContent =
        "Paused.";
}


// Reset brewing

function resetTimer() {

    if (!currentTea) {
        return;
    }

    clearInterval(countdown);
    countdown = null;

    remainingTime = totalTime;

    document.querySelector("#status").textContent =
        "Ready to steep?";

    updateTimer();
}


// Update the timer

function updateTimer() {

    var minutes = Math.floor(remainingTime / 60);
    var seconds = remainingTime % 60;

    document.querySelector("#timer").textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");

    updateColor();
}


// Change the background color

function updateColor() {

    var progress = 1 - remainingTime / totalTime;

    var endColor = currentTea.color;

    var red = Math.round(
        startColor[0] +
        (endColor[0] - startColor[0]) * progress
    );

    var green = Math.round(
        startColor[1] +
        (endColor[1] - startColor[1]) * progress
    );

    var blue = Math.round(
        startColor[2] +
        (endColor[2] - startColor[2]) * progress
    );

    document.body.style.backgroundColor =
        "rgb(" + red + "," + green + "," + blue + ")";


    // Keep text readable on darker backgrounds

    var brightness =
        red * 0.299 +
        green * 0.587 +
        blue * 0.114;

    if (brightness < 125) {

        document.body.style.color = "#fff9ed";

    } else {

        document.body.style.color = "#34352a";

    }


    // Update the circular progress indicator

    document.querySelector("#progress")
        .style.strokeDashoffset = 660 * (1 - progress);
}


// Press Enter to select a tea

document.querySelector("#teaInput")
    .addEventListener("keydown", function(event) {

        if (event.key === "Enter") {
            findTea();
        }

    });

    var palettes = {
    "jasmine tea": ["#FAF9EF", "#E8E1C8", "#C9B989", "#8F7A4F"],
    "black tea": ["#F3E5D5", "#D8C1AD", "#9B6848", "#5C3725"],
    "green tea": ["#F0F2DA", "#DDE3C1", "#B8C78A", "#74814B"],
    "oolong tea": ["#F5EAD7", "#E2D0B2", "#B68758", "#6C4C2E"],
    "white tea": ["#FAF9EF", "#EEE2C9", "#D8C28F", "#9E8657"],
    "pu-erh tea": ["#E8D8C8", "#CBB29F", "#8A5B46", "#4D3027"],
    "chamomile tea": ["#FCF6DF", "#F0E2B6", "#D9B85C", "#8E6D2D"],
    "hibiscus tea": ["#F5E2E7", "#D7B2BF", "#9B4B63", "#5E2235"]
};

function showPalette(name) {

    var colors = palettes[name];
    var container = document.querySelector("#paletteSwatches");

    container.innerHTML = "";

    for (var i = 0; i < colors.length; i++) {

        container.innerHTML += `
            <div class="swatch">
                <div class="swatchColor"
                    style="background-color: ${colors[i]}">
                </div>
                <p>${colors[i]}</p>
            </div>
        `;
    }
}
