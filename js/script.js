
const search = document.getElementById("text");

const foods = [
    "Pizza", "Burger", "Biryani", "Pasta",
    "Momos", "Noodles", "Sandwich", "Ice Cream"
];

const suggestions = document.createElement("div");
suggestions.style.cssText = `
    width: 100%;
    max-width: 580px;
    margin-top: 10px;
    border-radius: 16px;
    overflow: hidden;
    background: white;
    text-align: left;
    box-shadow: 0 8px 25px #0003;
`;

search.insertAdjacentElement("afterend", suggestions);

search.addEventListener("input", function () {
    const query = search.value.trim().toLowerCase();
    suggestions.replaceChildren();

    if (query === "") return;

    foods.filter(food => food.toLowerCase().includes(query))
        .forEach(function (food) {
            const button = document.createElement("button");
            button.type = "button";
            button.textContent = food;
            button.style.cssText = `
                display: block;
                width: 100%;
                padding: 12px 20px;
                border: none;
                background: white;
                color: #b91c2b;
                text-align: left;
                cursor: pointer;
                font-size: 16px;
            `;

            button.addEventListener("click", function () {
                search.value = food;
                suggestions.replaceChildren();
                search.focus();
            });

            suggestions.appendChild(button);
        });
});

search.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        suggestions.replaceChildren();

        if (search.value.trim() === "") {
            alert("Please enter a dish or cuisine!");
        } else {
            alert("Searching for: " + search.value);
        }
    }
});

// document.addEventListener("click", function (event) {
//     if (event.target !== search &&
//         !suggestions.contains(event.target)) {
//         suggestions.replaceChildren();
//     }
// });
