# Nutrition Bot

Telegram-бот для генерації персоналізованого плану харчування з використанням Google Gemini AI.

## Можливості

- Створення персоналізованого плану харчування (сніданок, обід, вечеря)
- Розрахунок КБЖУ на основі ваших цілей (набір маси, схуднення, підтримка ваги)
- Врахування рівня фізичної активності
- Адаптація рецептів під стиль готування (швидко, традиційно, без готування)
- Підтримка дієтичних обмежень (алергії, вегетаріанство, релігійні)

## Технології

- **Runtime**: Node.js v20+
- **Telegram Bot Framework**: grammY
- **AI Provider**: Google Gemini 1.5 Flash (безкоштовно)
- **Language**: JavaScript (ESM modules)

## Встановлення

### 1. Клонування репозиторію

```bash
git clone <repository-url>
cd nutrition-bot
```

### 2. Встановлення залежностей

```bash
npm install
```

### 3. Налаштування Firebase

**Створіть новий Firebase проект для бота:**

1. Відкрийте https://console.firebase.google.com/
2. Створіть новий проект **"Obsessed Nutrition"** (окремо від Obsessed)
3. Увімкніть Firestore Database (Production mode, europe-west)
4. Створіть Service Account та завантажте JSON credentials

**📄 Детальні інструкції:** [FIREBASE_SETUP.md](./FIREBASE_SETUP.md)

### 4. Налаштування змінних оточення

Створіть файл `.env` на основі `.env.example`:

```bash
cp .env.example .env
```

Заповніть змінні оточення:

```env
# Отримайте токен від @BotFather в Telegram
TELEGRAM_BOT_TOKEN=your_bot_token_here

# Отримайте API ключ з https://aistudio.google.com/app/apikey
GOOGLE_API_KEY=AIza...your_key_here

# Firebase credentials (з завантаженого JSON файлу Service Account)
FIREBASE_PROJECT_ID=obsessed-nutrition-xxxxx
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@obsessed-nutrition-xxxxx.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"

NODE_ENV=development
```

#### Як отримати токен Telegram Bot

1. Відкрийте Telegram і знайдіть [@BotFather](https://t.me/BotFather)
2. Відправте команду `/newbot`
3. Дотримуйтесь інструкцій (вкажіть назву та username бота)
4. Скопіюйте отриманий токен в `.env`

#### Як отримати Google API ключ

1. Перейдіть на [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Натисніть "Get API key" або "Create API key"
3. Скопіюйте API ключ в `.env`

**Безкоштовні ліміти:**
- 15 запитів на хвилину
- 1,500 запитів на день
- 1,000,000 токенів на хвилину

### 5. Деплой Firestore правил (опціонально)

Задеплойте правила безпеки Firestore за допомогою Firebase CLI:

```bash
# Авторизація у Firebase
npm run firebase:login

# Налаштування проекту
cp .firebaserc.example .firebaserc
# Відредагуйте .firebaserc та вкажіть ваш Project ID

# Деплой правил безпеки
npm run firebase:deploy
```

**📄 Детальні інструкції:** [FIREBASE_DEPLOY.md](./FIREBASE_DEPLOY.md)

## Запуск

### Режим розробки (з автоперезавантаженням)

```bash
npm run dev
```

### Продакшн режим

```bash
npm start
```

## Використання

### Команди бота

- `/start` - Почати роботу з ботом
- `/profile` - Налаштувати профіль (ціль, вага, зріст, вік, активність, стиль готування)
- `/menu` - Згенерувати план харчування на день
- `/help` - Показати довідку

### Приклад використання

1. Відкрийте свого бота в Telegram
2. Відправте `/start`
3. Відправте `/profile` і відповідайте на питання
4. Відправте `/menu` для генерації плану харчування

## Структура проєкту

```
nutrition-bot/
├── src/
│   ├── bot/                    # Telegram bot core
│   │   ├── index.js            # Bot initialization
│   │   ├── commands/           # Command handlers
│   │   └── conversations/      # Multi-step wizards
│   ├── services/               # Business logic
│   │   ├── ai/                 # Google Gemini integration
│   │   ├── profile/            # User profile management
│   │   └── session/            # Session storage
│   ├── models/                 # Data models
│   ├── utils/                  # Utilities
│   └── config/                 # Configuration
├── index.js                    # Application entry point
├── package.json
└── README.md
```

## Розробка

### Доступні команди

**Розробка:**
```bash
npm run dev          # Запуск з автоперезапуском (nodemon)
npm start            # Запуск у продакшн режимі
```

**Код якість:**
```bash
npm run lint         # Перевірка коду (ESLint)
npm run lint:fix     # Автовиправлення помилок
npm run format       # Форматування коду (Prettier)
npm test             # Запуск тестів (Vitest)
```

**Firebase:**
```bash
npm run firebase:login          # Авторизація у Firebase
npm run firebase:deploy         # Деплой Firestore правил
npm run firebase:deploy:indexes # Деплой Firestore індексів
npm run firebase:deploy:all     # Деплой всього
```

## Обмеження безкоштовної версії

Google Gemini 1.5 Flash має такі безкоштовні ліміти:

- 15 запитів на хвилину (RPM)
- 1,500 запитів на день (RPD)
- 1,000,000 токенів на хвилину (TPM)

**Рекомендації:**
- Для ~100 користувачів × 3 меню/день = 300 запитів/день (в межах лімітів)
- При перевищенні лімітів розгляньте перехід на Gemini Pro (платний)

## Переваги Firebase інтеграції

✅ **Надійність:** Профілі користувачів зберігаються в хмарі і не губляться
✅ **Масштабованість:** Підтримка тисяч користувачів одночасно
✅ **Безкоштовно:** Firebase Free Tier (50,000 читань/день)
✅ **Безпека:** Firestore Security Rules захищають дані
✅ **Готовність до інтеграції:** З мобільним додатком Obsessed у майбутньому

## Майбутні функції

### v1.1
- [ ] Додати вибір статі
- [ ] Історія згенерованих меню
- [ ] Кнопка регенерації меню
- [ ] Редагування окремих полів профілю

### v2.0 (Інтеграція з Obsessed)
- [ ] Синхронізація з мобільним застосунком Obsessed
- [ ] Об'єднання даних харчування та тренувань
- [ ] Адаптивні рекомендації на основі workout intensity
- [ ] Аналітика та графіки прогресу

## Документація

- **[FIREBASE_SETUP.md](./FIREBASE_SETUP.md)** - Налаштування Firebase проекту
- **[FIREBASE_DEPLOY.md](./FIREBASE_DEPLOY.md)** - Деплой Firestore правил та індексів
- **[CLAUDE.md](./CLAUDE.md)** - Технічна документація для розробників

## Підтримка

Якщо виникли проблеми або питання:

1. Перевірте документацію у [FIREBASE_SETUP.md](./FIREBASE_SETUP.md)
2. Перегляньте розділ Troubleshooting
3. Створіть Issue на GitHub

## Ліцензія

MIT

---

**Версія:** 1.0.0
**Автор:** Claude Code
**Дата оновлення:** 2026-01-03
