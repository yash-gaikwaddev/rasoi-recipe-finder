// searchRecipes.js - all search + filter logic in one plain function (easy to test).

// Options you can pass in:
//   query    text typed by the user (matches recipe name OR any ingredient)
//   category 'All', a meal category, 'Vegetarian' or 'Non-Vegetarian'
//   maxTime  null (any time) or a number of minutes; compared with prepTime
export function filterRecipes(recipes, { query = '', category = 'All', maxTime = null } = {}) {
  const text = query.trim().toLowerCase();

  return recipes.filter((recipe) => {
    // 1. Text match: name or ingredients
    const nameMatches = recipe.name.toLowerCase().includes(text);
    const ingredientMatches = recipe.ingredients.some((item) => item.toLowerCase().includes(text));
    const textOk = text === '' || nameMatches || ingredientMatches;

    // 2. Category match
    let categoryOk = true;
    if (category === 'Vegetarian') categoryOk = recipe.isVeg === true;
    else if (category === 'Non-Vegetarian') categoryOk = recipe.isVeg === false;
    else if (category !== 'All') categoryOk = recipe.category === category;

    // 3. Preparation time match
    const timeOk = maxTime === null || recipe.prepTime <= maxTime;

    return textOk && categoryOk && timeOk;
  });
}
