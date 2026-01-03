export const MealSchema = {
  name: 'string',
  ingredients: ['string'],
  recipe: 'string',
  nutrition: {
    calories: 'number',
    protein: 'number',
    fats: 'number',
    carbs: 'number',
  },
}

export const MenuSchema = {
  userId: 'string',
  date: 'timestamp',
  breakfast: 'MealSchema',
  lunch: 'MealSchema',
  dinner: 'MealSchema',
  totals: {
    calories: 'number',
    protein: 'number',
    fats: 'number',
    carbs: 'number',
  },
}
