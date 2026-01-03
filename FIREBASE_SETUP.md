# Firebase Setup Guide / Інструкція з налаштування Firebase

Цей гайд допоможе налаштувати Firebase для збереження профілів користувачів бота.

## Чому Firebase?

❌ **Проблема з MemoryStorage:** Профіль користувача зберігається в пам'яті і зникає при перезапуску бота.

✅ **Рішення з Firebase:** Профілі зберігаються в Firestore (хмарна база даних) і залишаються навіть після перезапуску.

## Покрокова інструкція

### 1. Відкрийте Firebase Console

Перейдіть на: https://console.firebase.google.com/

### 2. Створіть новий проект

**ВАЖЛИВО:** Не використовуйте існуючий проект "Obsessed" (для аналітики залу). Створіть окремий проект для бота харчування.

1. Натисніть **"Add project"** (Додати проект)
2. Введіть назву проекту: **Obsessed Nutrition** (або **obsessed-nutrition**)
3. Project ID буде згенерований автоматично (наприклад: `obsessed-nutrition-xxxxx`)
4. Вимкніть Google Analytics (не потрібен для бота) або залишіть увімкненим
5. Натисніть **"Create project"**

**Чому окремий проект?**
- ✅ Ізольовані дані (бот харчування не змішується з аналітикою залу)
- ✅ Окремі квоти (безплатний ліміт на кожен проект)
- ✅ Простіше управління доступами
- ✅ Можливість легко видалити бот, не зачіпаючи Obsessed

### 3. Увімкніть Firestore Database

1. У лівому меню виберіть **"Firestore Database"**
2. Натисніть **"Create database"** (якщо база ще не створена)
3. Виберіть режим:
   - **Production mode** (рекомендовано) - з правилами безпеки
   - Location: виберіть **europe-west** (найближчий до України)
4. Натисніть **"Enable"**

### 4. Налаштуйте правила безпеки Firestore

**Варіант А: Через Firebase Console (вручну)**

У вкладці **"Rules"** вставте такі правила:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Дозволити запис/читання тільки з серверного SDK (firebase-admin)
    match /bot_sessions/{sessionId} {
      allow read, write: if false;
    }
  }
}
```

**Важливо:** Ці правила забороняють клієнтський доступ, але дозволяють серверний (firebase-admin), який використовує бот.

**Варіант Б: Через Firebase CLI (рекомендовано)**

Ми створили файл `firestore.rules` з правилами безпеки. Задеплойте їх однією командою:

```bash
# 1. Авторизуйтесь у Firebase
npm run firebase:login

# 2. Створіть .firebaserc на основі шаблону
cp .firebaserc.example .firebaserc
# Відредагуйте .firebaserc та вкажіть ваш Project ID

# 3. Задеплойте правила
npm run firebase:deploy
```

**Детальні інструкції:** Дивіться файл [FIREBASE_DEPLOY.md](./FIREBASE_DEPLOY.md)

### 5. Створіть Service Account (Сервісний обліковий запис)

1. У лівому меню натисніть на **⚙️ іконку** (Settings) → **Project settings**
2. Перейдіть на вкладку **"Service accounts"**
3. Натисніть **"Generate new private key"**
4. Підтвердіть дію → завантажиться JSON файл з credentials

### 6. Отримайте credentials з JSON файлу

Відкрийте завантажений JSON файл. Він виглядає приблизно так:

```json
{
  "type": "service_account",
  "project_id": "obsessed-nutrition-xxxxx",
  "private_key_id": "...",
  "private_key": "-----BEGIN PRIVATE KEY-----\nMIIEvQIB...\n-----END PRIVATE KEY-----\n",
  "client_email": "firebase-adminsdk-xxxxx@obsessed-nutrition-xxxxx.iam.gserviceaccount.com",
  "client_id": "...",
  "auth_uri": "...",
  "token_uri": "...",
  "auth_provider_x509_cert_url": "...",
  "client_x509_cert_url": "..."
}
```

### 7. Додайте credentials у `.env` файл

Скопіюйте значення з JSON у ваш `.env` файл:

```bash
# Firebase Configuration (з нового проекту Obsessed Nutrition)
FIREBASE_PROJECT_ID=obsessed-nutrition-xxxxx
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@obsessed-nutrition-xxxxx.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nMIIEvQIB...\n-----END PRIVATE KEY-----\n"
```

**ВАЖЛИВО:**
- `FIREBASE_PRIVATE_KEY` має бути в **подвійних лапках**
- Зберігайте `\n` символи (перенос рядка) як є
- НЕ видаляйте `-----BEGIN PRIVATE KEY-----` і `-----END PRIVATE KEY-----`

### 8. Перевірте налаштування

Запустіть бота:

```bash
npm run dev
```

Якщо все налаштовано правильно, ви побачите у логах:

```
[INFO] Firebase storage initialized { collection: 'bot_sessions' }
[INFO] Bot initialized successfully
[INFO] Bot is running!
```

### 9. Перевірте Firestore

1. Відкрийте Firebase Console → Firestore Database
2. Створіть профіль у боті (`/profile`)
3. Оновіть сторінку Firestore
4. Ви побачите колекцію `bot_sessions` з вашими даними

**Структура даних:**
```
bot_sessions/
  ├── 123456789/          # Telegram chat ID
  │   ├── profile: {...}  # Профіль користувача
  │   └── updatedAt: "2026-01-03T..."
```

## Переваги Firebase

✅ **Надійність:** Дані не губляться при перезапуску бота
✅ **Масштабованість:** Підтримує мільйони користувачів
✅ **Безкоштовно:** Firebase має щедрий безплатний план
✅ **Синхронізація:** У майбутньому можна синхронізувати з мобільним додатком Obsessed

## Безкоштовний план Firebase

**Firestore (база даних):**
- ✅ 50,000 читань/день
- ✅ 20,000 записів/день
- ✅ 20,000 видалень/день
- ✅ 1 GB зберігання

**Для бота:**
- 1000 користувачів × 10 запитів/день = 10,000 операцій/день ✅ В межах ліміту
- Достатньо для ~5000 активних користувачів на день

## Troubleshooting (Вирішення проблем)

### Помилка: "Missing required environment variables"

**Причина:** Не всі Firebase змінні додані у `.env`

**Рішення:** Перевірте, що у `.env` є всі три змінні:
```bash
FIREBASE_PROJECT_ID=...
FIREBASE_CLIENT_EMAIL=...
FIREBASE_PRIVATE_KEY="..."
```

### Помилка: "FIREBASE_PRIVATE_KEY might be invalid"

**Причина:** Private key неправильно скопійований

**Рішення:**
1. Переконайтесь, що ключ в подвійних лапках: `"-----BEGIN..."`
2. Зберігайте `\n` символи (не заміняйте на реальні переноси рядка)
3. Скопіюйте весь ключ включно з `-----BEGIN PRIVATE KEY-----` та `-----END PRIVATE KEY-----`

### Помилка: "Failed to initialize Firebase"

**Причина:** Невалідні credentials або немає доступу до Firestore

**Рішення:**
1. Перегенеруйте Service Account key у Firebase Console
2. Переконайтесь, що Firestore Database увімкнена
3. Перевірте, що project_id співпадає у `.env` та Firebase Console

### Помилка: "Permission denied" у Firestore

**Причина:** Правила безпеки блокують доступ

**Рішення:**
- Це нормально! Правила блокують **клієнтський** доступ
- **Серверний** доступ (firebase-admin) працює незалежно від правил
- Якщо бот не може писати в Firestore - перевірте credentials

## Міграція даних (опціонально)

Якщо у вас вже є користувачі з MemoryStorage і ви хочете зберегти їхні профілі:

1. MemoryStorage очиститься при перезапуску (це очікувано)
2. Користувачі повторно заповнять профіль через `/profile`
3. Нові дані збережуться у Firebase і не зникнуть

**Автоматична міграція не потрібна**, оскільки MemoryStorage не зберігає дані між перезапусками.

## Наступні кроки

1. ✅ Firebase налаштовано → профілі зберігаються надійно
2. 🚀 У майбутньому: синхронізація з мобільним додатком Obsessed (Vue 3)
3. 📊 Можна додати аналітику (скільки користувачів, популярні страви)
4. ☁️ Деплой на Firebase Functions (хостинг бота безпосередньо у Firebase)

## Додаткові ресурси

- [Firebase Admin SDK Documentation](https://firebase.google.com/docs/admin/setup)
- [Firestore Security Rules](https://firebase.google.com/docs/firestore/security/get-started)
- [Firebase Pricing](https://firebase.google.com/pricing)

---

**Версія:** 1.0.0
**Дата оновлення:** 2026-01-03
**Автор:** Claude Code
