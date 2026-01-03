# Firebase Deployment Guide / Гайд по деплою Firebase

Інструкція по налаштуванню та деплою Firestore Security Rules за допомогою Firebase CLI.

## Передумови

1. ✅ Створено Firebase проект **Obsessed Nutrition**
2. ✅ Увімкнено Firestore Database
3. ✅ Додано Firebase credentials у `.env` файл

## Крок 1: Авторизація у Firebase

Увійдіть у Firebase CLI під своїм Google акаунтом:

```bash
npm run firebase:login
```

Або прямо через Firebase CLI:

```bash
firebase login
```

**Що відбудеться:**
- Відкриється браузер з Google авторизацією
- Виберіть Google акаунт, який має доступ до Firebase проекту
- Підтвердіть дозволи для Firebase CLI

## Крок 2: Налаштування проекту

Створіть файл `.firebaserc` на основі шаблону:

```bash
cp .firebaserc.example .firebaserc
```

Відредагуйте `.firebaserc` та вкажіть ваш Firebase project ID:

```json
{
  "projects": {
    "default": "obsessed-nutrition-xxxxx"
  }
}
```

**Де взяти Project ID?**
1. Відкрийте https://console.firebase.google.com/
2. Виберіть проект **Obsessed Nutrition**
3. ⚙️ Settings → Project settings
4. Project ID відображається вгорі (наприклад: `obsessed-nutrition-a1b2c`)

## Крок 3: Деплой Firestore Security Rules

Задеплойте правила безпеки з файлу `firestore.rules`:

```bash
npm run firebase:deploy
```

Або повна команда:

```bash
firebase deploy --only firestore:rules
```

**Що відбудеться:**
```
=== Deploying to 'obsessed-nutrition-xxxxx'...

i  deploying firestore
i  firestore: checking firestore.rules for compilation errors...
✔  firestore: rules file firestore.rules compiled successfully
i  firestore: uploading rules firestore.rules...
✔  firestore: released rules firestore.rules to cloud.firestore

✔  Deploy complete!
```

## Крок 4: Перевірка деплою

### Варіант 1: Firebase Console

1. Відкрийте https://console.firebase.google.com/
2. Виберіть проект **Obsessed Nutrition**
3. Firestore Database → вкладка **Rules**
4. Перевірте, що правила оновились

### Варіант 2: Firebase CLI

```bash
firebase firestore:rules:list
```

Покаже список всіх версій правил.

## Структура файлів

```
nutrition-bot/
├── firestore.rules          # Правила безпеки (комітимо в git)
├── firestore.indexes.json   # Індекси Firestore (комітимо в git)
├── firebase.json            # Конфігурація Firebase (комітимо в git)
├── .firebaserc.example      # Шаблон проекту (комітимо в git)
└── .firebaserc              # Ваш проект (НЕ комітимо в git)
```

## Доступні команди

### 🔐 Авторизація

```bash
npm run firebase:login          # Увійти в Firebase
firebase logout                 # Вийти з Firebase
```

### 🚀 Деплой

```bash
npm run firebase:deploy         # Деплой правил безпеки
npm run firebase:deploy:indexes # Деплой індексів
npm run firebase:deploy:all     # Деплой всього
```

### 📋 Перегляд стану

```bash
firebase projects:list          # Список всіх проектів
firebase use                    # Поточний проект
firebase use obsessed-nutrition # Змінити проект
```

## Firestore Security Rules

Файл `firestore.rules` містить правила безпеки для бази даних.

### Поточні правила

```javascript
match /bot_sessions/{sessionId} {
  // Тільки серверний доступ через Firebase Admin SDK
  allow read, write: if false;
}
```

**Що це означає:**
- ✅ Firebase Admin SDK (бот) має повний доступ (незалежно від правил)
- ❌ Клієнтський доступ заблокований (захист від несанкціонованого доступу)
- ✅ Дані захищені, навіть якщо хтось дізнається Firebase Config

### Редагування правил

1. Відредагуйте `firestore.rules`
2. Задеплойте зміни:
   ```bash
   npm run firebase:deploy
   ```
3. Правила оновляться одразу (без перезапуску бота)

## Firestore Indexes

Файл `firestore.indexes.json` містить індекси для складних запитів.

**Поточний стан:** Порожній (індекси не потрібні для простих запитів)

**Коли потрібні індекси:**
- Складні запити (multiple `where` + `orderBy`)
- Compound queries (запити по декількох полях)

**Як додати індекс:**
1. Firestore Console покаже помилку з посиланням на створення індексу
2. Або додайте вручну в `firestore.indexes.json`:
   ```json
   {
     "indexes": [
       {
         "collectionGroup": "bot_sessions",
         "queryScope": "COLLECTION",
         "fields": [
           { "fieldPath": "userId", "order": "ASCENDING" },
           { "fieldPath": "updatedAt", "order": "DESCENDING" }
         ]
       }
     ]
   }
   ```
3. Задеплойте:
   ```bash
   npm run firebase:deploy:indexes
   ```

## Troubleshooting

### Помилка: "Not logged in"

**Проблема:** Ви не авторизовані у Firebase CLI

**Рішення:**
```bash
npm run firebase:login
```

### Помилка: "No project active"

**Проблема:** Файл `.firebaserc` не створено або неправильний Project ID

**Рішення:**
1. Скопіюйте `.firebaserc.example` в `.firebaserc`
2. Вкажіть правильний Project ID з Firebase Console

### Помилка: "Permission denied"

**Проблема:** Ваш Google акаунт не має доступу до проекту

**Рішення:**
1. Переконайтесь, що ви увійшли під правильним акаунтом
2. Додайте свій акаунт як Editor/Owner у Firebase Console:
   - ⚙️ Settings → Users and permissions → Add member

### Помилка: "Compilation error in firestore.rules"

**Проблема:** Синтаксична помилка у файлі `firestore.rules`

**Рішення:**
1. Перевірте синтаксис у файлі
2. Використайте Firebase Console для валідації:
   - Firestore Database → Rules → Редактор покаже помилки

## CI/CD Деплой (опціонально)

Для автоматичного деплою через GitHub Actions:

1. Створіть Firebase CI Token:
   ```bash
   firebase login:ci
   ```

2. Додайте токен як GitHub Secret: `FIREBASE_TOKEN`

3. Створіть `.github/workflows/deploy.yml`:
   ```yaml
   name: Deploy Firebase Rules

   on:
     push:
       branches: [main]
       paths:
         - 'firestore.rules'
         - 'firestore.indexes.json'

   jobs:
     deploy:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v3
         - uses: actions/setup-node@v3
         - run: npm install -g firebase-tools
         - run: firebase deploy --only firestore:rules --token ${{ secrets.FIREBASE_TOKEN }}
   ```

## Корисні посилання

- [Firebase Security Rules Documentation](https://firebase.google.com/docs/firestore/security/get-started)
- [Firebase CLI Reference](https://firebase.google.com/docs/cli)
- [Firestore Rules Language](https://firebase.google.com/docs/rules/rules-language)

---

**Версія:** 1.0.0
**Дата оновлення:** 2026-01-03
**Автор:** Claude Code
