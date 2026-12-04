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
