# Цвета и типографика

## Цвета

Базовые цвета извлечены из Tailwind/Tokens:

- **Primary / Зеленый (акцент)**  
  `--color-emerald-600: oklch(0.596 0.145 163.225)` → приблизительно `#00A86B`.

- **Белый / Фон**  
  `--color-white: #FFFFFF`

- **Серые / Текст и бордеры**  
  - `--color-gray-50: oklch(0.985 0.002 247.839)` — светлый фон
  - `--color-gray-100: oklch(0.967 0.003 264.542)`
  - `--color-gray-200: oklch(0.928 0.006 264.531)`
  - `--color-gray-300: oklch(0.872 0.010 258.338)`
  - `--color-gray-400: oklch(0.707 0.022 261.325)`
  - `--color-gray-500: oklch(0.551 0.027 264.364)` — вторичный текст, иконки
  - `--color-gray-600: oklch(0.446 0.030 256.802)` — активные серые элементы
  - `--color-gray-700: oklch(0.373 0.034 259.733)`
  - `--color-gray-900: oklch(0.210 0.034 264.665)` — основной тёмный текст

- **Черный / Белый**  
  - `--color-black: #000000`
  - `--color-white: #FFFFFF`

### Рекомендованное сопоставление для Android

- `colorPrimary` / `primary` — `#00A86B`
- `colorOnPrimary` — `#FFFFFF`
- `colorBackground` — `#FFFFFF`
- `colorSurface` — `#FFFFFF`
- `colorOnSurface` — приблизительно `#111111` (тон — `gray-900`)
- `colorSecondaryText` — `gray-500`
- `colorBorderLight` — `gray-200`

## Радиусы и форма

Из CSS-токенов:

- `--radius-lg: 0.5rem` ≈ `8dp`
- `--radius-xl: 0.75rem` ≈ `12dp`
- `--radius-2xl: 1rem` ≈ `16dp`
- `--radius-3xl: 1.5rem` ≈ `24dp`

В прототипе наиболее часто используются радиусы в районе `0.75–1rem`, то есть **12–16dp**.

Рекомендация:
- **Карточки**: 16dp
- **Кнопки и чипы**: 12dp
- **Нижнее меню**: 16dp

## Типографика

CSS-токены шрифтов:

- `--text-xs: 0.75rem` (12 px)
- `--text-sm: 0.875rem` (14 px)
- `--text-base: 1rem` (16 px)
- `--text-lg: 1.125rem` (18 px)
- `--text-xl: 1.25rem` (20 px)
- `--text-2xl: 1.5rem` (24 px)
- `--text-3xl: 1.875rem` (30 px)

Рекомендованные текстовые стили для Android:

- `Title/Large` — 24sp, Medium
- `Title/Medium` — 20sp, Medium
- `Body/Regular` — 14–16sp, Regular
- `Caption` — 12sp, Regular
- `Label/Small` — 10–12sp, Medium (для мелких подпісей/чипов)

Шрифт выбирается по корпоративным стандартам банка (например, Roboto / фирменный шрифт). Важна **иерархия размеров**, а не конкретное имя шрифта.