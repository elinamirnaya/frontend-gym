# Frontend Gym

Монорепозиторий для домашних заданий. Каждое задание — отдельный пакет в папке `apps/`.

## Начало работы

### 1. Установи зависимости

```bash
pnpm install
```

### 2. Создай новое задание

Когда получаешь новое задание, создай для него отдельный пакет в папке `apps/`:

```bash
cd apps
pnpm create vite название-задания -- --template react-ts
cd название-задания
```

Открой `apps/название-задания/package.json` и добавь зависимость на shared-пакет:

```json
{
  "dependencies": {
    "@gym/shared": "workspace:*"
  }
}
```

Добавь `tsconfig.json` в папку задания:

```json
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "composite": true,
    "outDir": "./dist"
  },
  "include": ["src"],
  "references": [{ "path": "../../packages/shared" }]
}
```

> `composite: true` обязателен для всех пакетов, на которые ссылаются через `references`. Без него TypeScript выдаст ошибку.

Вернись в корень и установи зависимости:

```bash
cd ../..
pnpm install
```

### 3. Добавь скрипт запуска в корневой package.json

Открой корневой `package.json` и добавь скрипт для своего задания:

```json
{
  "scripts": {
    "dev:название-задания": "pnpm --filter название-задания dev"
  }
}
```

### 4. Запусти задание из корня репозитория

```bash
pnpm dev:название-задания
```

## Структура репозитория

```
frontend-gym/
├── packages/
│   └── shared/             # общие хуки и утилиты (@gym/shared)
├── apps/
│   ├── todo-app/           # задание 1
│   └── weather-widget/     # задание 2
├── tsconfig.base.json
└── pnpm-workspace.yaml
```

## Использование @gym/shared

```tsx
import { useLocalStorage } from '@gym/shared'

function App() {
  const [name, setName] = useLocalStorage('name', '')
  return <input value={name} onChange={e => setName(e.target.value)} />
}
```
