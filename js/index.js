var allMeals = [
  {
    name: "BBQ Pulled Pork",
    desc: "Slow-cooked pulled pork with tangy BBQ sauce",
    image: "imgs/meal-1.jpg",
    rating: 4.7,
    reviews: 412,
    prepTime: 15,
    cookTime: 240,
    servings: 4,
    difficulty: "Easy",
    category: "American",
    ingredients: [
      "2 lbs pork shoulder",
      "1 cup BBQ sauce",
      "1/4 cup brown sugar",
      "2 tbsp paprika",
      "1 tbsp garlic powder",
      "1 tsp black pepper",
      "8 burger buns",
      "Coleslaw for serving",
    ],
    instructions: [
      "Rub pork with spices and brown sugar.",
      "Place in slow cooker with BBQ sauce.",
      "Cook on low 8 hours until tender.",
      "Shred pork with two forks.",
      "Mix shredded pork with cooking liquid.",
      "Serve on buns with coleslaw.",
    ],
    nutrition: {
      calories: 520,
      protein: 42,
      carbs: 28,
      fat: 24,
      fiber: 2,
      sodium: 890,
    },
    tips: [
      "Use pork shoulder for best shredding",
      "Cook low and slow for tender meat",
      "Let meat rest before shredding",
      "Save extra sauce for serving",
    ],
  },
  {
    name: "Caprese Sandwich",
    desc: "Fresh mozzarella, tomato, and basil on ciabatta",
    image: "imgs/meal-2.jpg",
    rating: 4.5,
    reviews: 189,
    prepTime: 10,
    cookTime: 5,
    servings: 2,
    difficulty: "Easy",
    category: "Italian",
    ingredients: [
      "2 ciabatta rolls",
      "8 oz fresh mozzarella, sliced",
      "2 tomatoes, sliced",
      "1/4 cup fresh basil leaves",
      "2 tbsp balsamic glaze",
      "2 tbsp olive oil",
    ],
    instructions: [
      "Slice ciabatta rolls in half.",
      "Drizzle olive oil on bread.",
      "Layer mozzarella and tomato slices.",
      "Add fresh basil leaves.",
      "Drizzle with balsamic glaze.",
      "Press sandwich gently and serve.",
    ],
    nutrition: {
      calories: 380,
      protein: 18,
      carbs: 32,
      fat: 20,
      fiber: 3,
      sodium: 620,
    },
    tips: [
      "Use fresh mozzarella for best flavor",
      "Toast bread for extra crunch",
      "Add avocado for creaminess",
      "Serve immediately",
    ],
  },
  {
    name: "French Onion Soup",
    desc: "Classic French soup with caramelized onions and cheese",
    image: "imgs/meal-3.jpg",
    rating: 4.7,
    reviews: 267,
    prepTime: 15,
    cookTime: 60,
    servings: 4,
    difficulty: "Intermediate",
    category: "Mediterranean",
    ingredients: [
      "4 large onions, sliced",
      "4 cups beef broth",
      "1 cup white wine",
      "2 tbsp butter",
      "2 cloves garlic, minced",
      "4 slices French bread",
      "1 cup Gruyère cheese, grated",
      "Fresh thyme",
    ],
    instructions: [
      "Caramelize onions in butter until caramelized.",
      "Add garlic and cook 1 minute.",
      "Pour in wine and reduce by half.",
      "Add broth and thyme, simmer 20 minutes.",
      "Top bread with cheese and broil.",
      "Serve soup topped with cheesy bread.",
    ],
    nutrition: {
      calories: 320,
      protein: 12,
      carbs: 24,
      fat: 18,
      fiber: 4,
      sodium: 780,
    },
    tips: [
      "Caramelize onions slowly for sweetness",
      "Use good beef broth",
      "Gruyère adds authentic flavor",
      "Broil cheese until bubbly",
    ],
  },
  {
    name: "Shrimp Scampi",
    desc: "Garlic butter shrimp with pasta",
    image: "imgs/meal-4.jpg",
    rating: 4.8,
    reviews: 356,
    prepTime: 10,
    cookTime: 15,
    servings: 2,
    difficulty: "Easy",
    category: "Seafood",
    ingredients: [
      "1 lb shrimp, peeled",
      "8 oz linguine",
      "4 cloves garlic, minced",
      "1/4 cup butter",
      "1/4 cup white wine",
      "Lemon juice",
      "Fresh parsley",
      "Red pepper flakes",
    ],
    instructions: [
      "Cook pasta according to package.",
      "Sauté garlic in butter until fragrant.",
      "Add shrimp and cook until pink.",
      "Pour in wine and lemon juice.",
      "Toss shrimp with pasta.",
      "Garnish with parsley and pepper flakes.",
    ],
    nutrition: {
      calories: 420,
      protein: 32,
      carbs: 38,
      fat: 14,
      fiber: 2,
      sodium: 650,
    },
    tips: [
      "Don't overcook shrimp",
      "Use fresh lemon juice",
      "Reserve pasta water for sauce",
      "Add white wine for depth",
    ],
  },
  {
    name: "Vegetable Curry",
    desc: "Spiced vegetable curry with coconut milk",
    image: "imgs/meal-5.jpg",
    rating: 4.6,
    reviews: 234,
    prepTime: 20,
    cookTime: 30,
    servings: 4,
    difficulty: "Easy",
    category: "Asian",
    ingredients: [
      "2 cups mixed vegetables",
      "1 can coconut milk",
      "2 tbsp curry powder",
      "1 onion, diced",
      "3 cloves garlic",
      "1 tbsp ginger",
      "2 tbsp oil",
      "Rice for serving",
    ],
    instructions: [
      "Sauté onion, garlic, and ginger.",
      "Add curry powder and cook 1 minute.",
      "Add vegetables and stir-fry.",
      "Pour in coconut milk.",
      "Simmer 20 minutes until tender.",
      "Serve over rice.",
    ],
    nutrition: {
      calories: 340,
      protein: 8,
      carbs: 32,
      fat: 20,
      fiber: 8,
      sodium: 520,
    },
    tips: [
      "Use seasonal vegetables",
      "Adjust spice to taste",
      "Fresh ginger adds warmth",
      "Serve with naan bread",
    ],
  },
  {
    name: "Lasagna Bolognese",
    desc: "Layers of pasta, meat sauce, and creamy béchamel",
    image: "imgs/meal-6.jpg",
    rating: 4.9,
    reviews: 478,
    prepTime: 30,
    cookTime: 90,
    servings: 4,
    difficulty: "Intermediate",
    category: "Italian",
    ingredients: [
      "12 lasagna sheets",
      "1 lb ground beef",
      "1 onion, chopped",
      "3 cloves garlic",
      "2 cups tomato sauce",
      "2 cups béchamel sauce",
      "1 cup Parmesan, grated",
      "Fresh basil",
    ],
    instructions: [
      "Brown beef with onion and garlic.",
      "Add tomato sauce and simmer.",
      "Layer pasta, meat sauce, and béchamel.",
      "Repeat layers ending with béchamel.",
      "Top with Parmesan cheese.",
      "Bake 45 minutes until golden.",
    ],
    nutrition: {
      calories: 580,
      protein: 32,
      carbs: 42,
      fat: 30,
      fiber: 4,
      sodium: 920,
    },
    tips: [
      "Let lasagna rest 10 minutes",
      "Use fresh pasta sheets",
      "Make béchamel smooth",
      "Add mozzarella for extra cheese",
    ],
  },
  {
    name: "Caesar Salad",
    desc: "Classic salad with crispy romaine and creamy dressing",
    image: "imgs/meal-7.jpg",
    rating: 4.4,
    reviews: 198,
    prepTime: 15,
    cookTime: 0,
    servings: 2,
    difficulty: "Easy",
    category: "Mediterranean",
    ingredients: [
      "2 romaine hearts",
      "1/2 cup Caesar dressing",
      "1/4 cup Parmesan, shaved",
      "1 cup croutons",
      "1 lemon, cut into wedges",
      "Black pepper",
    ],
    instructions: [
      "Chop romaine into bite-size pieces.",
      "Toss with Caesar dressing.",
      "Top with Parmesan and croutons.",
      "Season with black pepper.",
      "Serve with lemon wedges.",
    ],
    nutrition: {
      calories: 320,
      protein: 12,
      carbs: 18,
      fat: 22,
      fiber: 3,
      sodium: 680,
    },
    tips: [
      "Chill romaine before serving",
      "Make dressing fresh",
      "Add grilled chicken for protein",
      "Toss just before serving",
    ],
  },
  {
    name: "Pad Thai",
    desc: "Thai stir-fried noodles with tamarind sauce",
    image: "imgs/meal-8.jpg",
    rating: 4.8,
    reviews: 445,
    prepTime: 20,
    cookTime: 15,
    servings: 2,
    difficulty: "Intermediate",
    category: "Asian",
    ingredients: [
      "8 oz rice noodles",
      "8 oz chicken breast, sliced",
      "2 eggs",
      "1/4 cup tamarind paste",
      "3 tbsp fish sauce",
      "2 tbsp sugar",
      "1 cup bean sprouts",
      "Crushed peanuts",
    ],
    instructions: [
      "Soak rice noodles in warm water.",
      "Stir-fry chicken until cooked.",
      "Scramble eggs in pan.",
      "Add noodles, tamarind, fish sauce, sugar.",
      "Toss everything together.",
      "Top with sprouts and peanuts.",
    ],
    nutrition: {
      calories: 480,
      protein: 28,
      carbs: 52,
      fat: 16,
      fiber: 4,
      sodium: 1100,
    },
    tips: [
      "Soak noodles, don't boil",
      "Balance sweet and sour",
      "High heat for wok flavor",
      "Add chives for freshness",
    ],
  },
  {
    name: "Margherita Pizza",
    desc: "Classic Neapolitan pizza with fresh mozzarella and basil",
    image: "imgs/meal-9.jpg",
    rating: 4.9,
    reviews: 512,
    prepTime: 90,
    cookTime: 12,
    servings: 2,
    difficulty: "Intermediate",
    category: "Italian",
    ingredients: [
      "1 pizza dough",
      "1/2 cup tomato sauce",
      "8 oz fresh mozzarella",
      "Fresh basil leaves",
      "2 tbsp olive oil",
      "1 tsp sea salt",
    ],
    instructions: [
      "Stretch dough to 12-inch circle.",
      "Spread tomato sauce thinly.",
      "Tear mozzarella over sauce.",
      "Drizzle with olive oil.",
      "Bake at highest temp 10-12 min.",
      "Top with basil and serve.",
    ],
    nutrition: {
      calories: 520,
      protein: 22,
      carbs: 58,
      fat: 20,
      fiber: 3,
      sodium: 840,
    },
    tips: [
      "Use hot oven for crispy crust",
      "Fresh mozzarella is key",
      "Don't overload toppings",
      "Add basil after baking",
    ],
  },
  {
    name: "Classic Beef Burger",
    desc: "Juicy beef patty with classic toppings",
    image: "imgs/meal-10.jpg",
    rating: 4.6,
    reviews: 421,
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    difficulty: "Easy",
    category: "American",
    ingredients: [
      "1 lb ground beef (80/20)",
      "4 burger buns",
      "4 slices cheddar cheese",
      "Lettuce and tomato",
      "1/4 cup mayonnaise",
      "2 tbsp ketchup",
      "Pickles",
    ],
    instructions: [
      "Form beef into 4 patties.",
      "Season patties with salt and pepper.",
      "Grill 4-5 min per side.",
      "Add cheese in last minute.",
      "Toast buns lightly.",
      "Assemble with toppings and sauces.",
    ],
    nutrition: {
      calories: 640,
      protein: 36,
      carbs: 34,
      fat: 38,
      fiber: 2,
      sodium: 980,
    },
    tips: [
      "Don't press patties while cooking",
      "Use 80/20 beef for juiciness",
      "Toast buns for texture",
      "Let patties rest 5 minutes",
    ],
  },
  {
    name: "Chicken Stir-Fry",
    desc: "Quick stir-fried chicken with vegetables",
    image: "imgs/meal-11.jpg",
    rating: 4.5,
    reviews: 324,
    prepTime: 15,
    cookTime: 15,
    servings: 4,
    difficulty: "Easy",
    category: "Asian",
    ingredients: [
      "1 lb chicken breast, sliced",
      "2 cups mixed vegetables",
      "3 tbsp soy sauce",
      "1 tbsp sesame oil",
      "2 cloves garlic",
      "1 tsp ginger",
      "1 tbsp cornstarch",
      "Rice for serving",
    ],
    instructions: [
      "Mix chicken with cornstarch and soy sauce.",
      "Stir-fry chicken until golden.",
      "Add garlic, ginger, vegetables.",
      "Stir-fry 3-4 minutes.",
      "Drizzle sesame oil.",
      "Serve over rice.",
    ],
    nutrition: {
      calories: 360,
      protein: 34,
      carbs: 28,
      fat: 12,
      fiber: 5,
      sodium: 820,
    },
    tips: [
      "Cut vegetables uniformly",
      "High heat for wok hei",
      "Marinate chicken 15 minutes",
      "Don't overcook vegetables",
    ],
  },
  {
    name: "Mediterranean Quinoa Bowl",
    desc: "Healthy bowl with quinoa, chickpeas, and vegetables",
    image: "imgs/meal-12.jpg",
    rating: 4.5,
    reviews: 156,
    prepTime: 20,
    cookTime: 35,
    servings: 2,
    difficulty: "Easy",
    category: "Mediterranean",
    ingredients: [
      "1 cup quinoa",
      "1 can chickpeas",
      "1 cucumber, diced",
      "1 cup cherry tomatoes",
      "1/4 cup red onion",
      "1/4 cup feta cheese",
      "Lemon juice and olive oil",
      "Fresh parsley",
    ],
    instructions: [
      "Cook quinoa according to package.",
      "Roast chickpeas with spices 20 min.",
      "Chop cucumber, tomatoes, onion.",
      "Fluff quinoa and let cool.",
      "Assemble bowl with vegetables.",
      "Top with feta, lemon, and parsley.",
    ],
    nutrition: {
      calories: 380,
      protein: 14,
      carbs: 48,
      fat: 14,
      fiber: 10,
      sodium: 480,
    },
    tips: [
      "Rinse quinoa before cooking",
      "Roast chickpeas until crispy",
      "Use fresh lemon juice",
      "Meal prep friendly",
    ],
  },
  {
    name: "Chicken Tikka Masala",
    desc: "Creamy spiced chicken curry",
    image: "imgs/meal-13.jpg",
    rating: 4.7,
    reviews: 389,
    prepTime: 20,
    cookTime: 30,
    servings: 4,
    difficulty: "Intermediate",
    category: "Asian",
    ingredients: [
      "1 lb chicken, cubed",
      "1 cup yogurt",
      "2 tbsp tikka spice",
      "1 can tomato sauce",
      "1 cup heavy cream",
      "1 onion, diced",
      "3 cloves garlic",
      "Rice for serving",
    ],
    instructions: [
      "Marinate chicken in yogurt and spices.",
      "Grill chicken until charred.",
      "Sauté onion and garlic.",
      "Add tomato sauce and cream.",
      "Simmer chicken in sauce 15 min.",
      "Serve over basmati rice.",
    ],
    nutrition: {
      calories: 460,
      protein: 32,
      carbs: 28,
      fat: 24,
      fiber: 4,
      sodium: 720,
    },
    tips: [
      "Marinate overnight for flavor",
      "Char chicken for authenticity",
      "Use heavy cream",
      "Serve with naan",
    ],
  },
  {
    name: "Thai Green Curry",
    desc: "Spicy Thai curry with coconut milk and basil",
    image: "imgs/meal-14.jpg",
    rating: 4.7,
    reviews: 312,
    prepTime: 15,
    cookTime: 25,
    servings: 4,
    difficulty: "Intermediate",
    category: "Asian",
    ingredients: [
      "1 lb chicken, sliced",
      "2 tbsp green curry paste",
      "1 can coconut milk",
      "1 bell pepper, sliced",
      "1/2 cup bamboo shoots",
      "Thai basil leaves",
      "1 tbsp fish sauce",
      "1 tsp sugar",
    ],
    instructions: [
      "Fry curry paste in oil until fragrant.",
      "Add chicken and cook through.",
      "Pour in coconut milk.",
      "Add vegetables and bamboo shoots.",
      "Season with fish sauce and sugar.",
      "Stir in basil and serve.",
    ],
    nutrition: {
      calories: 420,
      protein: 28,
      carbs: 18,
      fat: 26,
      fiber: 3,
      sodium: 780,
    },
    tips: [
      "Fry paste to release oils",
      "Use full-fat coconut milk",
      "Fresh Thai basil is essential",
      "Adjust chili for heat",
    ],
  },
];

var mealCard = document.getElementById("mealCard");
var activeTab = "ingredients";
var currentMealIndex = 0;
var isBookmarked = false;
var isShared = false;

// preload all meal images so changing the meal is instant
for (var i = 0; i < allMeals.length; i++) {
  var preloadImage = new Image();
  preloadImage.src = allMeals[i].image;
}

function getRandomMeal() {
  return Math.floor(Math.random() * allMeals.length);
}

function changeTab(tabName) {
  activeTab = tabName;
  var tabNames = ["ingredients", "instructions", "nutrition", "tips"];
  for (var i = 0; i < tabNames.length; i++) {
    var btn = document.getElementById("tabBtn-" + tabNames[i]);
    var panel = document.getElementById("panel-" + tabNames[i]);
    if (tabNames[i] === activeTab) {
      btn.classList.add("active-tab");
      panel.classList.remove("d-none");
    } else {
      btn.classList.remove("active-tab");
      panel.classList.add("d-none");
    }
  }
}

function tabBtnClass(tabName) {
  if (tabName === activeTab) {
    return "tab-btn active-tab";
  }
  return "tab-btn";
}

function panelClass(tabName) {
  if (tabName === activeTab) {
    return "tab-panel";
  }
  return "tab-panel d-none";
}

function toggleBookmark() {
  isBookmarked = !isBookmarked;
  displayMeal(allMeals[currentMealIndex]);
}

function toggleShare() {
  isShared = !isShared;
  displayMeal(allMeals[currentMealIndex]);
}

function toggleMenu() {
  var menu = document.getElementById("mobileMenu");
  menu.classList.toggle("d-none");
}


function displayMeal(meal) {
  var ingredientsMarkup = meal.ingredients
    .map(function (item, index) {
      return `<div class="ingredient-item"><span class="ing-circle"><span class="ing-number">${index + 1}</span><i class="fa-solid fa-check ing-check"></i></span><span>${item}</span></div>`;
    })
    .join("");

  var instructionsMarkup = meal.instructions
    .map(function (item, index) {
      return `<div class="instruction-item"><span class="step-number">${index + 1}</span><span>${item}</span></div>`;
    })
    .join("");

  var tipsMarkup = meal.tips
    .map(function (item) {
      return `<div class="tip-item"><i class="fa-regular fa-circle-check"></i><span>${item}</span></div>`;
    })
    .join("");

  var bannerMarkup = "";
  if (meal.prepTime + meal.cookTime > 45) {
    bannerMarkup = `<div class="prep-banner"><i class="fa-solid fa-triangle-exclamation"></i><div><b>Extended Preparation Time</b><span>This recipe requires more than 45 minutes to prepare. Plan accordingly!</span></div></div>`;
  }

  var bookmarkIcon = isBookmarked
    ? "fa-solid fa-bookmark"
    : "fa-regular fa-bookmark";
  var bookmarkClass = isBookmarked
    ? "square-icon bookmark-active"
    : "square-icon";
  var shareClass = isShared ? "square-icon share-active" : "square-icon";

  mealCard.innerHTML = `
    <div class="meal-photo">
      <img class="main-img" src="${meal.image}" alt="${meal.name}" />
      <div class="rating-pill"><i class="fa-solid fa-star"></i><b>${meal.rating}</b><span>(${meal.reviews} reviews)</span></div>
      <div class="stats-bar">
        <div class="stat-item"><i class="fa-regular fa-clock icon-orange"></i><span class="stat-label">Prep Time</span><span class="stat-value">${meal.prepTime} min</span></div>
        <div class="stat-item"><i class="fa-solid fa-fire icon-red"></i><span class="stat-label">Cook Time</span><span class="stat-value">${meal.cookTime} min</span></div>
        <div class="stat-item"><i class="fa-solid fa-user-group icon-blue"></i><span class="stat-label">Servings</span><span class="stat-value">${meal.servings} people</span></div>
      </div>
    </div>
    <div class="meal-info">
      <div class="badges-row">
        <span class="meal-badge badge-difficulty">${meal.difficulty}</span>
        <span class="meal-badge badge-category">${meal.category}</span>
      </div>
      <div class="name-row">
        <h2>${meal.name}</h2>
        <div class="name-actions">
          <button class="${bookmarkClass}" type="button" onclick="toggleBookmark()"><i class="${bookmarkIcon}"></i></button>
          <button class="${shareClass}" type="button" onclick="toggleShare()"><i class="fa-solid fa-share-nodes"></i></button>
        </div>
      </div>
      <p class="meal-desc">${meal.desc}</p>
      ${bannerMarkup}
      <div class="tabs-row">
        <button id="tabBtn-ingredients" class="${tabBtnClass("ingredients")}" onclick="changeTab('ingredients')"><i class="fa-solid fa-list"></i>Ingredients</button>
        <button id="tabBtn-instructions" class="${tabBtnClass("instructions")}" onclick="changeTab('instructions')"><i class="fa-solid fa-book-open"></i>Instructions</button>
        <button id="tabBtn-nutrition" class="${tabBtnClass("nutrition")}" onclick="changeTab('nutrition')"><i class="fa-solid fa-chart-pie"></i>Nutrition</button>
        <button id="tabBtn-tips" class="${tabBtnClass("tips")}" onclick="changeTab('tips')"><i class="fa-regular fa-lightbulb"></i>Chef's Tips</button>
      </div>
      <div class="tab-panels">
        <div id="panel-ingredients" class="${panelClass("ingredients")}"><div class="ingredients-box">${ingredientsMarkup}</div></div>
        <div id="panel-instructions" class="${panelClass("instructions")}"><div class="instructions-box">${instructionsMarkup}</div></div>
        <div id="panel-nutrition" class="${panelClass("nutrition")}">
          <div class="nutrition-grid">
            <div class="nutrition-card"><span class="nut-chip chip-calories"><i class="fa-solid fa-fire"></i></span><span class="nut-label">Calories</span><span class="nut-value">${meal.nutrition.calories} kcal</span></div>
            <div class="nutrition-card"><span class="nut-chip chip-protein"><i class="fa-solid fa-dumbbell"></i></span><span class="nut-label">Protein</span><span class="nut-value">${meal.nutrition.protein}g</span></div>
            <div class="nutrition-card"><span class="nut-chip chip-carbs"><i class="fa-solid fa-wheat-awn"></i></span><span class="nut-label">Carbohydrates</span><span class="nut-value">${meal.nutrition.carbs}g</span></div>
            <div class="nutrition-card"><span class="nut-chip chip-fat"><i class="fa-solid fa-droplet"></i></span><span class="nut-label">Fat</span><span class="nut-value">${meal.nutrition.fat}g</span></div>
            <div class="nutrition-card"><span class="nut-chip chip-fiber"><i class="fa-solid fa-seedling"></i></span><span class="nut-label">Fiber</span><span class="nut-value">${meal.nutrition.fiber}g</span></div>
            <div class="nutrition-card"><span class="nut-chip chip-sodium"><i class="fa-solid fa-cube"></i></span><span class="nut-label">Sodium</span><span class="nut-value">${meal.nutrition.sodium}mg</span></div>
          </div>
        </div>
        <div id="panel-tips" class="${panelClass("tips")}">${tipsMarkup}</div>
      </div>
      <div class="card-footer-row">
        <button class="try-btn" onclick="tryAnotherRecipe()"><i class="fa-solid fa-arrows-rotate"></i>Try Another Recipe</button>
      </div>
    </div>`;
}

function tryAnotherRecipe() {
  var randomIndex = getRandomMeal();
  while (randomIndex === currentMealIndex) {
    randomIndex = getRandomMeal();
  }
  currentMealIndex = randomIndex;
  displayMeal(allMeals[currentMealIndex]);
}

currentMealIndex = getRandomMeal();
displayMeal(allMeals[currentMealIndex]);
