<p align="center">
  <img src="https://builder.syvixor.com/apple-touch-icon.png" width="90" height="90" alt="Skills Icons" />
</p>
<h1 align="center">Skills Icons</h1>
<p align="center">
  <a href="https://www.npmjs.com/package/@syvixor/skills-icons" target="_blank">
    <img src="https://img.shields.io/npm/v/%40syvixor%2Fskills-icons?style=flat-square&label=VERSION&color=%2334A2EB" alt="NPM Version" />
  </a>
  <a href="https://github.com/syvixor/skills-icons" target="_blank">
    <img src="https://img.shields.io/github/stars/syvixor/skills-icons?style=flat-square&label=STARS&color=%23EBAE34" alt="Github Stars" />
  </a>
  <a href="https://github.com/syvixor/skills-icons/issues" target="_blank">
    <img src="https://img.shields.io/github/issues/syvixor/skills-icons?style=flat-square&label=ISSUES&color=%23F25633" alt="Github Stars" />
  </a>
</p>

<p align="center">
Демонструйте свій tech-stack за допомогою настроюваних іконок: просто перелічіть через кому технології, які хочете використати.
</p>

> [!IMPORTANT]
> Ми будемо дуже вдячні, якщо ви поставите нашому репозиторію зірку! Це допоможе нам стати помітнішими та підтримає проєкт.

### Доступні мови 🌐

- 🇬🇧 [English (Англійська)](../../README.md)
- 🇨🇳 [中文 (Chinese)](../zh/README.md)
- 🇪🇸 [Español (Spanish)](../es/README.md)
- 🇪🇸 [Català (Català)](../ca/README.md)
- 🇮🇹 [Italiano (Italian)](../it/README.md)
- 🇷🇺 [Русский (Russian)](../ru/README.md)
- 🇺🇦 Українська (Ukrainian) ⬅
- 🇹🇷 [Türkçe (Turkish)](../tr/README.md)
- 🇵🇹 [Português (Portuguese)](../pt/README.md)
- 🇩🇪 [Deutsch (German)](../de/README.md)
- 🇰🇷 [한국어 (Korean)](../ko/README.md)
- 🇯🇵 [日本語 (Japanese)](../ja/README.md)
- 🇮🇳 [हिन्दी (Hindi)](../hin/README.md)
- 🇮🇳 [മലയാളം (Malayalam)](../ml/README.md)
- 🇮🇳 [ಕನ್ನಡ (Kannada)](../kn/README.md)
- 🇬🇷 [Ελληνικά (Greek)](../el/README.md)
- 🇧🇷 [Português Brasileiro (Brazilian Portuguese)](../pt-BR/README.md)
- 🇲🇾 [Bahasa Melayu (Malay)](../ms/README.md)
- 🇧🇩 [বাংলা (Bengali)](../bn/README.md)
- 🇮🇩 [Bahasa Indonesia (Indonesian)](../id/README.md)
- 🇳🇱 [Nederlands (Dutch)](../nl/README.md)

#### Основні URL 🔗

- https://skills.syvixor.com
- https://skills-icons.vercel.app

##### Приклад ❔

```markdown
[![Skills](https://skills.syvixor.com/api/icons?i=ts,node,expressjs,react,tailwindcss,postgresql,prisma,zustand)](https://github.com/syvixor/skills-icons)
```

##### Попередній перегляд 🌄

[![Skills](https://skills.syvixor.com/api/icons?i=ts,node,expressjs,react,tailwindcss,postgresql,prisma,zustand)](https://github.com/syvixor/skills-icons)

### Параметри конфігурації 🛠️

| Параметр  | Опис                                                  | Обов'язковий | За замовчуванням |
| --------- | ----------------------------------------------------- | ------------ | ---------------- |
| `i`       | Список назв іконок, розділених комами                 | Так          | /                |
| `perline` | Кількість іконок у рядку                              | Ні           | 15               |
| `radius`  | Радіус заокруглення кутів іконок (значення від 25 до 85) | Ні        | 40               |

### Темна та світла тема 🌗

`Skills Icons` тепер підтримує автоматичне визначення теми — іконки плавно адаптуються до темного 🌙 або світлого ☀️ режиму вашої системи без параметрів чи ручного налаштування.

Це працює завдяки вбудованому медіазапиту `CSS` `prefers-color-scheme`, який визначає поточні уподобання користувача щодо теми та відповідно змінює кольори SVG.

### Доступні іконки 🎨

Щоб переглянути всі доступні іконки, відвідайте [URL Builder](https://builder.syvixor.com). Там можна шукати та налаштовувати іконки.

### Участь у розробці 🎖️

Ми раді допомозі від кожного! Якщо ви хочете долучитися до розвитку проєкту, ознайомтеся з детальними рекомендаціями в [CONTRIBUTING.md](./CONTRIBUTING.md).

#### Способи долучитися

- Додавання нових іконок: створюйте pull request'и, щоб розширити нашу колекцію іконок.
- Виправлення помилок: допоможіть нам знаходити та усувати помилки.
- Документація: допоможіть нам покращити документацію.

#### Налаштування середовища розробки

```bash
# Клонувати репозиторій
git clone https://github.com/syvixor/skills-icons.git

# Встановити залежності
yarn install

# Запустити сервер розробки
yarn dev

# Запустити тести
yarn test
```

Додаткові інструкції для початку роботи дивіться в рекомендаціях у [CONTRIBUTING.md](./CONTRIBUTING.md).

### Використання Docker 🐳

У цьому розділі описано, як зібрати та запустити проєкт `Skills Icons` за допомогою Docker. Виконайте наведені нижче кроки, щоб контейнеризувати застосунок і керувати ним.

#### Вимоги

Переконайтеся, що у вас встановлено таке програмне забезпечення:
- Docker (версії 18.09 або новішої)

#### Збірка Docker-образу

Щоб зібрати Docker-образ для `Skills Icons`:
1. Відкрийте термінал і перейдіть до каталогу проєкту
2. Виконайте таку команду:
```bash
docker build -t skills-icons .
# або
sudo docker build -t skills-icons .
```

#### Запуск Docker-контейнера

Після збірки образу його можна запустити в контейнері:
1. Виконайте таку команду:
```bash
docker run -p 3000:3000 skills-icons
# або
sudo docker run -p 3000:3000 skills-icons
```

Ця команда запустить контейнер і зробить його доступним через порт 3000, після чого застосунок `Skills Icons` буде доступний у вашому браузері за адресою http://localhost:3000.

### Запит на видалення іконок 🚫

Ми прагнемо дотримуватися всіх правил використання торгових марок і авторських прав. Якщо ви представляєте компанію, іконка якої є в цьому проєкті, і хочете її видалення, або якщо вважаєте, що ми використали іконку в спосіб, що порушує ваші правила щодо торгових марок, створіть issue в цьому репозиторії та опишіть своє звернення. Ми оперативно розглянемо ваш запит і вживемо відповідних заходів. Дякуємо за розуміння та співпрацю.

### Підтримка 💝

Якщо цей проєкт здався вам корисним, ми будемо дуже раді, якщо ви:

- Поставите репозиторію зірку
- Поділитеся ним з іншими
- Долучитеся до розробки

### Подяка всім учасникам 🙏

[![Contributors](https://contrib.rocks/image?repo=syvixor/skills-icons)](https://github.com/syvixor/skills-icons/graphs/contributors)

### Ліцензія 📝

Цей проєкт ліцензовано на умовах [MIT License](../../LICENSE)
