// Keep the existing storage format, but let people paste the whole recipe at once.
// Quantities stay with ingredient names; do not guess or split on commas/fractions.
const lines = value => String(value || '').replace(/\r\n?/g, '\n').split('\n')
  .map(line => line.trim().replace(/^(?:[-*•]\s+|\d+[.)]\s+)/, '').trim()).filter(Boolean);

export function parseRecipeText(ingredientsText, stepsText) {
  return {
    ingredients: lines(ingredientsText).map(item => ({ item, quantity: '' })),
    steps: lines(stepsText)
  };
}

export function recipeTextError({ ingredients, steps }) {
  if (ingredients.length > 40 || ingredients.some(item => item.item.length > 120)) return 'ingredients';
  if (steps.length > 40 || steps.some(step => step.length < 2 || step.length > 500)) return 'steps';
  return '';
}
