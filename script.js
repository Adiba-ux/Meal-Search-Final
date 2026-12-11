
var allMeals = [];

var mealInput = document.getElementById("mealInput");
var resultLimit = document.getElementById("resultLimit");
var searchBtn = document.getElementById("searchBtn");
var showAllBtn = document.getElementById("showAllBtn");
var mealResults = document.getElementById("mealResults");

searchBtn.addEventListener("click", function() {

    var mealName = mealInput.value.trim();
    var limit = parseInt(resultLimit.value);

    mealResults.innerHTML = "";
    allMeals = [];

    if (mealName == "" || isNaN(limit) || limit < 1) {
        mealResults.innerHTML = "<p>Please enter a meal name and result limit.</p>";
        return;
    }

    fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=" + encodeURIComponent(mealName))
    .then(function(response) {
        return response.json();
    })
    .then(function(data) {

        if (data.meals == null) {
            mealResults.innerHTML = "<p>No meals found!</p>";
            return;
        }

        allMeals = data.meals;

        displayMeals(0, limit);

    })
    .catch(function(error) {
        console.log(error);
        mealResults.innerHTML = "<p>Something went wrong!</p>";
    });

});


function displayMeals(start, end) {

    for (var i = start; i < end && i < allMeals.length; i++) {

        var meal = allMeals[i];

        var ingredientsHTML = "";

        for (var j = 1; j <= 20; j++) {

            var ingredient = meal["strIngredient" + j];
            var measure = meal["strMeasure" + j];

            if (ingredient != null && ingredient.trim() != "") {

                ingredientsHTML += `
                    <li>
                        <span>${ingredient}</span>
                        <span>${measure || ""}</span>
                    </li>
                `;
            }
        }

        var instructionText = meal.strInstructions || "No instructions available.";

        var processSteps = instructionText.split(/\r?\n+/);

        if (processSteps.length == 1) {
            processSteps = instructionText.split(/(?<=[.!?])\s+/);
        }

        var processHTML = "";

        for (var k = 0; k < processSteps.length; k++) {

            var step = processSteps[k].trim();

            if (step != "") {
                processHTML += `
                    <div class="process-step">
                        <span class="step-number">${k + 1}</span>
                        <p>${step}</p>
                    </div>
                `;
            }
        }

        mealResults.innerHTML += `
            <div class="meal-card">

                <h3>${meal.strMeal}</h3>

                <p class="meal-id">Meal ID: ${meal.idMeal}</p>

                <img src="${meal.strMealThumb}" alt="${meal.strMeal}">

                <div class="ingredients-section">
                    <h4>🥗 Ingredients</h4>
                    <ul class="ingredient-list">
                        ${ingredientsHTML}
                    </ul>
                </div>

                <div class="process-section">
                    <h4>👩‍🍳 Cooking Instructions</h4>
                    <div class="process-list">
                        ${processHTML}
                    </div>
                </div>

            </div>
        `;
    }
}


showAllBtn.addEventListener("click", function() {

    mealResults.innerHTML = "";

    if (allMeals.length == 0) {
        mealResults.innerHTML = "<p>Please search for meals first.</p>";
        return;
    }

    displayMeals(0, allMeals.length);

});


