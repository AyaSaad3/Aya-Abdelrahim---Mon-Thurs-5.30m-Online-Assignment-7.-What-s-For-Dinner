var image = document.getElementById("image");
var ratingAverage = document.getElementById("rating-average");
var ratingQuantity = document.getElementById("rating-quantity");
var prepTimeDisplay = document.getElementById("prep-time-display");
var cookTimeDisplay = document.getElementById("cook-time-display");
var servingsDisplay = document.getElementById("servings-display");
var recipeName = document.getElementById("recipe-name");
var recipeDescription = document.getElementById("recipe-description");
var difficultyBadge = document.getElementById("difficulty-badge");
var categoryBadge = document.getElementById("category-badge");
var ingredientsList = document.getElementById("ingredients-list");
var instructionsList = document.getElementById("instrictions-list");
var caloriesValue = document.getElementById("calories-value");
var proteinValue = document.getElementById("protein-value");
var carbsValue = document.getElementById("carbs-value");
var fatValue = document.getElementById("fat-value");
var fiberValue = document.getElementById("fiber-value");
var sodiumValue = document.getElementById("sodium-value");
var tipsList = document.getElementById("tips-list");
var timeWarning = document.getElementById("time-warning");
var Btn = document.getElementById("try-another-btn");

var recipes = [
  {
    image: "./Images/photo-1574071318508-1cdbab80d002.jpeg",
    ratingAverage: "4.9",
    ratingQuantity: "(512 reviews)",
    prepTime: "90 min",
    cookTime: "12 min",
    servings: "2 people",
    name: "Margherita Pizza",
    description: "Classic Italian pizza with fresh mozzarella and basil",
    difficulty: "Intermediate",
    category: "Italian",
    ingredients: [
      "300g pizza dough",
      "200g crushed tomatoes",
      "250g fresh mozzarella",
      "Fresh basil leaves",
      "2 tablespoons olive oil",
      "2 cloves garlic, minced",
      "Salt and pepper to taste",
      "Parmesan cheese for topping",
    ],
    instructions: [
      "Let pizza dough come to room temperature and rest for 1 hour.",
      "Preheat oven to maximum temperature (usually 250°C/480°F).",
      "Mix crushed tomatoes with olive oil, garlic, salt, and pepper for the sauce.",
      "Roll out dough on a floured surface to desired thickness.",
      "Spread tomato sauce, add torn mozzarella pieces, and drizzle with olive oil.",
      "Bake for 10-12 minutes until crust is golden. Top with fresh basil and parmesan.",
    ],
    nutrition: {
      calories: "580 kcal",
      protein: "24g",
      carbs: "68g",
      fat: "22g",
      fiber: "4g",
      sodium: "920mg",
    },
    tips: [
      "Use a pizza stone for crispier crust",
      "Don't overload with toppings - less is more",
      "Add basil after baking to keep it fresh",
      "Let dough rest properly for best texture",
    ],
  },
  {
    image: "./Images/photo-1603133872878-684f208fb84b.jpeg",
    ratingAverage: "4.5",
    ratingQuantity: "(324 reviews)",
    prepTime: "15 min",
    cookTime: "15 min",
    servings: "4 people",
    name: "Chicken Stir-Fry",
    description: "Quick and healthy stir-fry with colorful vegetables",
    difficulty: "Easy",
    category: "Asian",
    ingredients: [
      "500g chicken breast, sliced",
      "2 bell peppers, sliced",
      "1 broccoli head, florets",
      "2 carrots, julienned",
      "3 tablespoons soy sauce",
      "2 tablespoons oyster sauce",
      "1 tablespoon sesame oil",
      "2 cloves garlic, minced",
      "Fresh ginger, grated",
    ],
    instructions: [
      "Mix soy sauce, oyster sauce, and sesame oil for the sauce.",
      "Heat wok over high heat with oil. Cook chicken until golden, remove and set aside.",
      "Add more oil if needed. Stir-fry garlic and ginger for 30 seconds.",
      "Add vegetables, starting with hardest ones (carrots, broccoli). Cook for 3-4 minutes.",
      "Return chicken to wok, add bell peppers and sauce. Toss for 2 minutes.",
      "Serve immediately over steamed rice or noodles.",
    ],
    nutrition: {
      calories: "320 kcal",
      protein: "34g",
      carbs: "18g",
      fat: "12g",
      fiber: "5g",
      sodium: "840mg",
    },
    tips: [
      "Cut all ingredients before starting to cook",
      "Keep heat high for authentic stir-fry texture",
      "Don't overcrowd the wok or vegetables will steam",
      "Add cashews or peanuts for extra crunch",
    ],
  },
  {
    image: "./Images/photo-1565299585323-38d6b0865b47.jpeg",
    ratingAverage: "4.6",
    ratingQuantity: "(278 reviews)",
    prepTime: "15 min",
    cookTime: "20 min",
    servings: "4 people",
    name: "Beef Tacos",
    description: "Flavorful Mexican tacos with seasoned ground beef",
    difficulty: "Easy",
    category: "American",
    ingredients: [
      "500g ground beef",
      "8 taco shells",
      "1 onion, diced",
      "2 tablespoons taco seasoning",
      "Shredded lettuce",
      "Diced tomatoes",
      "Shredded cheddar cheese",
      "Sour cream",
      "Salsa",
    ],
    instructions: [
      "Heat a large skillet over medium-high heat. Cook ground beef until browned.",
      "Add diced onion and cook until softened, about 5 minutes.",
      "Stir in taco seasoning and 1/2 cup water. Simmer for 10 minutes.",
      "Warm taco shells according to package directions.",
      "Fill each shell with seasoned beef.",
      "Top with lettuce, tomatoes, cheese, sour cream, and salsa. Serve immediately.",
    ],
    nutrition: {
      calories: "420 kcal",
      protein: "26g",
      carbs: "32g",
      fat: "20g",
      fiber: "4g",
      sodium: "780mg",
    },
    tips: [
      "Drain excess fat from beef for healthier tacos",
      "Warm shells in oven for better texture",
      "Prepare all toppings before cooking beef",
      "Use ground turkey for a lighter option",
    ],
  },
  {
    image: "./Images/photo-1633504581786-316c8002b1b9.jpeg",
    ratingAverage: "4.8",
    ratingQuantity: "(356 reviews)",
    prepTime: "10 min",
    cookTime: "15 min",
    servings: "2 people",
    name: "Shrimp Scampi",
    description: "Garlicky shrimp in white wine butter sauce",
    difficulty: "Easy",
    category: "Seafood",
    ingredients: [
      "400g large shrimp, peeled",
      "300g linguine pasta",
      "6 cloves garlic, minced",
      "1/2 cup white wine",
      "4 tablespoons butter",
      "2 tablespoons olive oil",
      "Fresh parsley, chopped",
      "Lemon juice and zest",
      "Red pepper flakes",
    ],
    instructions: [
      "Cook linguine according to package directions. Reserve 1 cup pasta water.",
      "Heat olive oil and 2 tablespoons butter in a large pan. Add garlic and red pepper flakes, cook for 1 minute.",
      "Add shrimp, cook until pink on both sides, about 3-4 minutes. Remove and set aside.",
      "Add white wine to pan, simmer for 2 minutes. Add remaining butter and lemon juice.",
      "Return shrimp to pan, add cooked pasta and toss. Add pasta water if needed.",
      "Garnish with parsley, lemon zest, and serve immediately.",
    ],
    nutrition: {
      calories: "520 kcal",
      protein: "36g",
      carbs: "54g",
      fat: "18g",
      fiber: "3g",
      sodium: "620mg",
    },
    tips: [
      "Don't overcook shrimp - they cook very quickly",
      "Use good quality white wine for best flavor",
      "Toss pasta in sauce for maximum flavor absorption",
      "Add extra lemon for bright, fresh taste",
    ],
  },
  {
    image: "./Images/photo-1546793665-c74683f339c1.jpeg",
    ratingAverage: "4.4",
    ratingQuantity: "(198 reviews)",
    prepTime: "15 min",
    cookTime: "0 min",
    servings: "2 people",
    name: "Caesar Salad",
    description: "Classic salad with crispy romaine and creamy dressing",
    difficulty: "Easy",
    category: "Mediterranean",
    ingredients: [
      "1 large romaine lettuce",
      "1/2 cup Caesar dressing",
      "1/2 cup parmesan cheese, shaved",
      "1 cup croutons",
      "2 anchovy fillets (optional)",
      "Lemon wedges",
      "Black pepper",
    ],
    instructions: [
      "Wash and dry romaine lettuce thoroughly. Tear into bite-sized pieces.",
      "Place lettuce in a large salad bowl.",
      "Add Caesar dressing and toss until evenly coated.",
      "Add croutons and half the parmesan cheese. Toss gently.",
      "Top with remaining parmesan shavings and anchovies if using.",
      "Serve immediately with lemon wedges and fresh black pepper.",
    ],
    nutrition: {
      calories: "320 kcal",
      protein: "12g",
      carbs: "18g",
      fat: "22g",
      fiber: "3g",
      sodium: "680mg",
    },
    tips: [
      "Use cold, crisp lettuce for best texture",
      "Make homemade croutons for better flavor",
      "Add grilled chicken for a complete meal",
      "Don't dress salad until ready to serve",
    ],
  },
  {
    image: "./Images/photo-1585032226651-759b368d7246.jpeg",
    ratingAverage: "4.6",
    ratingQuantity: "(289 reviews)",
    prepTime: "20 min",
    cookTime: "30 min",
    servings: "4 people",
    name: "Vegetable Curry",
    description: "Hearty vegetarian curry with coconut milk",
    difficulty: "Easy",
    category: "Asian",
    ingredients: [
      "2 potatoes, cubed",
      "1 cauliflower, florets",
      "2 carrots, sliced",
      "1 can chickpeas",
      "400ml coconut milk",
      "3 tablespoons curry powder",
      "1 onion, diced",
      "3 cloves garlic, minced",
      "Fresh spinach",
    ],
    instructions: [
      "Heat oil in a large pot. Sauté onion until soft, add garlic and curry powder, cook for 1 minute.",
      "Add potatoes and carrots, cook for 5 minutes.",
      "Pour in coconut milk and 1 cup water. Bring to simmer.",
      "Add cauliflower and chickpeas. Cook for 20 minutes until vegetables are tender.",
      "Stir in fresh spinach and cook until wilted.",
      "Serve hot over basmati rice or with naan bread."
    ],
    nutrition: {
      calories: "380 kcal",
      protein: "14g",
      carbs: "48g",
      fat: "16g",
      fiber: "12g",
      sodium: "480mg",
    },
    tips: [
      "Add vegetables in order of cooking time needed",
      "Adjust curry powder amount to taste",
      "Use full-fat coconut milk for creamier curry",
      "Add protein like tofu or paneer if desired"
    ],
  },
];

function getRandomRecipe() {
  var randomRecipe = recipes[Math.floor(Math.random() * recipes.length)];
  return randomRecipe;
}

function updateRecipe(recipe) {
  image.innerHTML = `<img id="recipe-image" class="w-100 h-100 object-fit-cover" src="${recipe.image}" alt="${recipe.name}">`;

  ratingAverage.textContent = recipe.ratingAverage;
  ratingQuantity.textContent = recipe.ratingQuantity;

  prepTimeDisplay.textContent = recipe.prepTime;
  cookTimeDisplay.textContent = recipe.cookTime;
  servingsDisplay.textContent = recipe.servings;

  recipeName.textContent = recipe.name;
  recipeDescription.textContent = recipe.description;
  difficultyBadge.textContent = recipe.difficulty;
  categoryBadge.textContent = recipe.category;

  ingredientsList.innerHTML = "";
  for (var i = 0; i < recipe.ingredients.length; i++) {
    ingredientsList.innerHTML += `
        <li class="list-unstyled row align-items-center p-0 m-0">
            <span class="num rounded-circle col-1 p-0">${i + 1}</span>
            <span class="text col-10 p-0">${recipe.ingredients[i]}</span>
        </li>
    `;
  }

  instructionsList.innerHTML = "";
  for (var i = 0; i < recipe.instructions.length; i++) {
    instructionsList.innerHTML += `
        <li class="list-unstyled row align-items-center m-0">
            <span class="num rounded-4 col-1">${i + 1}</span>
            <span class="text col-10 p-0">${recipe.instructions[i]}</span>
        </li>
    `;
  }

  caloriesValue.textContent = recipe.nutrition.calories;
  proteinValue.textContent = recipe.nutrition.protein;
  carbsValue.textContent = recipe.nutrition.carbs;
  fatValue.textContent = recipe.nutrition.fat;
  fiberValue.textContent = recipe.nutrition.fiber;
  sodiumValue.textContent = recipe.nutrition.sodium;

  tipsList.innerHTML = "";
  for (var i = 0; i < recipe.tips.length; i++) {
    tipsList.innerHTML += `
        <div class="tips-card">
            <i class="fa-solid fa-circle-check fa-lg me-2" style="color: #E17100;"></i>
            <p class="d-inline-block m-0">${recipe.tips[i]}</p>
        </div>
    `;
  }

  var prepTimeMinutes = recipe.prepTime.split(" ")[0];
  if (prepTimeMinutes > 45) {
    timeWarning.style.display = "flex";
  } else {
    timeWarning.style.display = "none";
  }
}

updateRecipe(getRandomRecipe());

Btn.onclick = function () {
  updateRecipe(getRandomRecipe());
};
