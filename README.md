# Портфоліо

Багатомовний сайт-портфоліо на Next.js і Payload CMS. Вміст сайту, проєкти, категорії та форми редагуються в адмін-панелі Payload, а фронтенд отримує опубліковані дані на сервері.

## Можливості

- Публічні сторінки українською та англійською мовами (`/ua`, `/en`); мова за замовчуванням — українська.
- Головна сторінка складається із секцій, налаштованих у Payload: Hero, About, Services, Cases, Stack, Marquee, CTA і Contacts.
- Каталог проєктів із категоріями, сторінками окремих кейсів і rich text-вмістом.
- Адмін-панель Payload для сторінок, проєктів, медіафайлів, форм і загальних налаштувань сайту.
- Форми зворотного зв’язку з перевіркою обов’язкових полів, origin і частоти надсилання. Заявки зберігаються в CMS.
- SEO-метадані, Open Graph, Twitter Cards, canonical і alternate-посилання для мовних версій.
- Анімація появи елементів під час прокручування, адаптивні стилі й інтерфейсні компоненти на власному CSS.

## Технології

- Next.js 16 App Router, React 19, TypeScript
- Payload CMS 3 із PostgreSQL
- Lexical rich text editor, Payload SEO і перекладач
- CSS, Sharp, Vitest і Playwright
- Docker Compose для локального запуску застосунку, PostgreSQL і Adminer

## Вимоги

- Node.js `22.23.4` або сумісна версія, зазначена в `package.json`
- pnpm 9 або новіша версія
- PostgreSQL 17 для локальної розробки з CMS

## Швидкий запуск

1. Встановіть залежності:

   ```bash
   pnpm install
   ```

2. Створіть локальний файл `.env` на основі `.env.example` і вкажіть рядок підключення до PostgreSQL та секрет Payload. Приклад для PostgreSQL із `docker-compose.yml`:

   ```env
   DATABASE_URL=postgresql://root:root@localhost:5432/portfolio
   PAYLOAD_SECRET=replace-with-a-long-random-secret
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ```

3. Запустіть PostgreSQL (наприклад, через Docker Compose, див. нижче), а потім застосунок:

   ```bash
   pnpm dev
   ```

4. Відкрийте [http://localhost:3000/ua](http://localhost:3000/ua). Адмін-панель доступна за адресою [http://localhost:3000/admin](http://localhost:3000/admin).

Щоб увійти до адмін-панелі, створіть користувача доступним сценарієм реєстрації Payload або налаштуйте користувача відповідно до правил проєкту. Щоб наповнити сайт, додайте дані до `homePage`, `generalData`, колекцій `pages`, `cases`, `casesCategory`, `media` і `forms`.

## Змінні середовища

| Змінна | Призначення |
| --- | --- |
| `DATABASE_URL` | Рядок підключення до PostgreSQL; потрібен для роботи Payload і CMS. |
| `PAYLOAD_SECRET` | Секрет Payload для сесій і захищених операцій; задайте довге випадкове значення. |
| `NEXT_PUBLIC_SITE_URL` | Публічна URL-адреса сайту; використовується для генерації SEO-посилань. Типове значення — `http://localhost:3000`. |
| `NEXT_PUBLIC_BACKEND_URL` | Базова URL-адреса backend, яку використовують серверні завантажувачі даних. Типово задано адресу мережі розробки; для локального запуску зазвичай вкажіть `http://localhost:3000`. |
| `NEXT_PUBLIC_SITE_TITLE` | Назва сайту; типове значення — `Portfolio`. |
| `OPENROUTER_API_KEY` | Необов’язковий ключ для перекладу через OpenRouter у Payload. |
| `GEMINI_API_KEY` | Необов’язковий ключ для перекладу через Gemini у Payload. |
| `TELEGRAM_BOT_TOKEN` | Токен Telegram-бота для отправки уведомлений о заявках. Хранить только на сервере. |
| `TELEGRAM_CHAT_ID` | ID личного чата или группы, куда бот отправляет заявки. |
| `SMTP_HOST` | SMTP-сервер провайдера, например `sandbox.smtp.mailtrap.io`. |
| `SMTP_PORT` | Порт SMTP, обычно `587` для STARTTLS, `465` для TLS или `2525` для Mailtrap Sandbox. |
| `SMTP_USERNAME` | Имя пользователя SMTP. |
| `SMTP_PASSWORD` | Пароль SMTP. Хранить только на сервере. |
| `SMTP_FROM` | Адрес отправителя, разрешённый SMTP-провайдером. |
| `SMTP_TO` | Адрес получателя уведомлений. |

Docker Compose читає окремий файл `.env.docker`, якого немає в репозиторії. Створіть його з налаштуваннями для контейнера застосунку. Hostname бази даних у Docker-мережі — `db`, порт — `5432`, база — `portfolio`, користувач і пароль із compose-файлу — `root`.

## Запуск через Docker Compose

Команда `docker:dev` запускає PostgreSQL і Adminer, а потім dev-контейнер застосунку:

```bash
pnpm docker:dev
```

Adminer буде доступний за адресою [http://localhost:8080](http://localhost:8080). Для підключення виберіть сервер `db` з контейнера Adminer або `localhost` з хоста, порт `5432`, базу `portfolio`, користувача й пароль `root`.

Зупинити контейнери та переглянути журнали застосунку можна командами:

```bash
pnpm docker:down
pnpm docker:logs
```

## Команди

| Команда | Призначення |
| --- | --- |
| `pnpm dev` | Запустити Next.js у режимі розробки. |
| `pnpm devsafe` | Видалити `.next` і повторно запустити dev-сервер. |
| `pnpm build` | Зібрати production-версію. |
| `pnpm start` | Запустити production-сервер після збирання. |
| `pnpm lint` | Запустити ESLint. |
| `pnpm test:int` | Запустити інтеграційні тести Vitest. |
| `pnpm test:e2e` | Запустити end-to-end тести Playwright. |
| `pnpm test` | Послідовно запустити інтеграційні та end-to-end тести. |
| `pnpm generate:types` | Оновити типи Payload у `src/payload-types.ts`. |
| `pnpm generate:importmap` | Оновити import map компонентів адмін-панелі Payload. |
| `pnpm payload` | Викликати CLI Payload. |
| `pnpm docker:dev` | Запустити середовище розробки через Docker Compose. |
| `pnpm docker:down` | Зупинити Docker Compose. |
| `pnpm docker:logs` | Переглядати журнали контейнера застосунку. |

## Маршрути й API

- `/{locale}` — головна сторінка, наприклад `/ua` або `/en`.
- `/{locale}/cases` — каталог проєктів.
- `/{locale}/cases/{slug}` — сторінка проєкту.
- `/{locale}/{slug}` — сторінка з CMS.
- `/admin` — інтерфейс Payload CMS.
- `/api/*` — REST API Payload; також налаштовано GraphQL і OpenAPI/Swagger через плагіни Payload.
- `POST /form-requests` — надсилання заявки з форми, налаштованої в CMS.

Локалі й словники розташовані в `src/i18n/`. Схеми колекцій, блоків і глобальних налаштувань Payload описані в `src/app_payload/`, а конфігурація CMS — у `src/payload.config.ts`.

## Перевірки

Для інтеграційних та e2e-тестів потрібні відповідні налаштування середовища; тести адмін-панелі використовують тестового користувача. Запускайте потрібний набір окремо під час налагодження:

```bash
pnpm test:int
pnpm test:e2e
```

## Основна структура

```text
src/
├── app/
│   ├── (frontend)/[locale]/   # Публічні локалізовані сторінки
│   ├── (payload)/             # Адмін-панель і API Payload
│   └── form-requests/          # Endpoint для заявок із сайту
├── app_payload/                # Колекції, globals, блоки й поля CMS
├── components/                 # Секції сторінок та UI-компоненти
├── i18n/                       # Локалі й словники ua/en
├── styles/                     # Базові стилі та стилі сторінок
├── api/api-server.ts           # Серверне читання даних Payload і SEO
└── payload.config.ts           # Конфігурація Payload CMS
```
