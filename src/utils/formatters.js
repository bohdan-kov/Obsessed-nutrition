/**
 * Format menu data into Telegram message
 */
export function formatMenuMessage(menu) {
  return `
🍳 **СНІДАНОК: ${menu.breakfast.name}**
Калорії: ${menu.breakfast.nutrition.calories} | Б: ${menu.breakfast.nutrition.protein}г | Ж: ${menu.breakfast.nutrition.fats}г | В: ${menu.breakfast.nutrition.carbs}г

Інгредієнти:
${menu.breakfast.ingredients.map(i => `• ${i}`).join('\n')}

Приготування: ${menu.breakfast.recipe}

---

🍽 **ОБІД: ${menu.lunch.name}**
Калорії: ${menu.lunch.nutrition.calories} | Б: ${menu.lunch.nutrition.protein}г | Ж: ${menu.lunch.nutrition.fats}г | В: ${menu.lunch.nutrition.carbs}г

Інгредієнти:
${menu.lunch.ingredients.map(i => `• ${i}`).join('\n')}

Приготування: ${menu.lunch.recipe}

---

🌙 **ВЕЧЕРЯ: ${menu.dinner.name}**
Калорії: ${menu.dinner.nutrition.calories} | Б: ${menu.dinner.nutrition.protein}г | Ж: ${menu.dinner.nutrition.fats}г | В: ${menu.dinner.nutrition.carbs}г

Інгредієнти:
${menu.dinner.ingredients.map(i => `• ${i}`).join('\n')}

Приготування: ${menu.dinner.recipe}

---

📊 **ВСЬОГО ЗА ДЕНЬ:**
Калорії: ${menu.totals.calories} | Білки: ${menu.totals.protein}г | Жири: ${menu.totals.fats}г | Вуглеводи: ${menu.totals.carbs}г
`
}

/**
 * Format profile data for display
 */
export function formatProfileMessage(profile) {
  const goalLabels = {
    bulk: '💪 Набір маси',
    cut: '🔥 Схуднення',
    maintain: '⚖️ Підтримка ваги',
  }

  const activityLabels = {
    sedentary: 'Сидячий',
    moderate: 'Помірний',
    active: 'Активний',
  }

  const cookingLabels = {
    quick: 'Швидке приготування',
    traditional: 'Традиційне приготування',
    no_cooking: 'Без готування',
  }

  return `
📋 **ВАШ ПРОФІЛЬ:**

Ціль: ${goalLabels[profile.goal] || profile.goal}
Вага: ${profile.weight} кг
Зріст: ${profile.height} см
Вік: ${profile.age} років
Рівень активності: ${activityLabels[profile.activityLevel] || profile.activityLevel}
Стиль готування: ${cookingLabels[profile.cookingStyle] || profile.cookingStyle}
Обмеження: ${profile.restrictions || 'немає'}
`
}
