# traffic63.ru — сайт агентства

Чистая статика: `next build` (`output: 'export'`) → `out/` → бакет Yandex Object Storage `traffic63.ru`.
Сервера нет. Общая архитектура — `ARCHITECTURE.md` в корне traffic63.

| Что | Где |
|---|---|
| Статьи блога | `content/blog/<slug>.md` (+ картинки в `public/blog/<slug>/`), читает `lib/blog.ts` при сборке |
| Форма заявки | `components/sections/ContactForm.tsx` → `lib/lead.ts` → функция `lead` (`platform/lead`) |
| Редиректы старых URL | правила бакета, `deploy/bucket-website.json` (`yc storage bucket update --website-settings-from-file`) |
| CSP | `<meta>` из `lib/csp.ts` (бакет заголовки не ставит) |
| Деплой | push в `master` → `.github/workflows/deploy.yml` → `scripts/deploy.mjs` |

## Команды

```sh
npm run dev        # разработка
npm run build      # статика в out/
npm run preview    # out/ так, как его отдаёт бакет (http://localhost:4173)
npm run deploy     # заливка out/ в бакет: BUCKET, AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY
```

Для сборки нужны `NEXT_PUBLIC_SITE_ID=traffic63` и `NEXT_PUBLIC_LEAD_URL` (см. `.env.example`).

`scripts/deploy.mjs` сжимает HTML/JS/CSS заранее (gzip, `Content-Encoding`) — Object Storage сам не сжимает;
`_next/static` кэшируется на год, HTML — `no-cache`.

## Скорость

Первый экран не должен ждать JS: не прятать контент в `opacity: 0` до гидрации (framer-motion `initial`)
и не запускать тяжёлые анимации с фильтрами при загрузке — см. комментарии в `Hero.tsx` и `WhatWeDo.tsx`.

## Как выкладывать изменения

1. Работа идёт в отдельной ветке → pull request в `master`.
   На PR автоматически запускается **Check** (`.github/workflows/check.yml`): линтер, типы,
   аудит зависимостей, сборка. Зелёная галочка — можно сливать. Секретов у этой проверки нет.
2. Слияние в `master` запускает **Build & Deploy** (`deploy.yml`): проверка на утёкшие ключи
   (gitleaks) → сборка → заливка в бакет → автотест живого сайта (страницы, редирект, форма).
   Итог — таблица на странице запуска (Actions → запуск → Summary). Через ~3 минуты изменения на сайте.
3. Если что-то упало — сайт остаётся прежним (заливка идёт только после успешной сборки);
   смотреть красный шаг в Actions.

Перезапустить деплой без коммита: Actions → Build & Deploy → **Run workflow**.
Новая статья блога: файл `content/blog/<slug>.md` + картинки в `public/blog/<slug>/` → PR → слить.

### Настройки GitHub (уже заданы, менять не нужно)

Settings → Environments → `production` (деплой только из `master`):

| Тип | Имя | Значение |
|---|---|---|
| переменная | `YC_BUCKET` | `traffic63.ru` |
| переменная | `NEXT_PUBLIC_SITE_ID` | `traffic63` |
| переменная | `NEXT_PUBLIC_LEAD_URL` | адрес функции `lead` (API Gateway `traffic63-api`) |
| секрет | `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY` | ключ сервисного аккаунта `sa-deploy-traffic63` — может только писать в бакет |

Ротация ключа (раз в 90 дней): `yc iam access-key create --service-account-name sa-deploy-traffic63`,
вписать новые значения в секреты, старый ключ удалить (`yc iam access-key delete <id>`).
Dependabot раз в неделю предлагает обновления (не раньше 7 дней после выхода версии) — это обычные PR, их проверяет Check.
