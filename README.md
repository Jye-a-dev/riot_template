# Riot.js v10 Feature-Based Starter (`riot_template`)

Template khởi tạo dự án frontend hiện đại sử dụng **Riot.js v10** (Single-File Components), **Vite 8**, **TypeScript 6 (Strict)**, **Tailwind CSS v4**, **Zod v4**, cùng hệ thống kiểm soát chất lượng mã nguồn (ESLint Flat Config, Prettier, Husky, Lint-Staged, Commitlint).

## Phiên bản thư viện đã cài đặt

| Thành phần        | Gói / Công cụ                                   | Phiên bản thực tế             |
| ----------------- | ----------------------------------------------- | ----------------------------- |
| UI Framework      | `riot`                                          | `10.1.7`                      |
| SFC Compiler      | `@riotjs/compiler`                              | `10.0.5`                      |
| Build Tool        | `vite`                                          | `8.4.5`                       |
| Language          | `typescript`                                    | `6.0.3`                       |
| Styling           | `tailwindcss` / `@tailwindcss/vite`             | `4.3.5`                       |
| Class Utilities   | `clsx` / `tailwind-merge`                       | `2.1.1` / `3.7.3`             |
| Icons             | `lucide-static`                                 | `1.96.0`                      |
| Schema Validation | `zod`                                           | `4.6.7`                       |
| Linter            | `eslint` / `typescript-eslint`                  | `10.17.0` / `8.77.0`          |
| HTML/Riot ESLint  | `eslint-plugin-html` / `eslint-config-prettier` | `8.2.1` / `10.2.0`            |
| Formatter         | `prettier` / `prettier-plugin-tailwindcss`      | `3.10.3` / `0.8.1`            |
| Git Hooks         | `husky` / `lint-staged` / `@commitlint/cli`     | `9.1.7` / `17.7.1` / `21.3.0` |

## Yêu cầu hệ thống

- **Node.js**: `>= 22` (khuyến nghị dùng `.nvmrc` với `nvm use`)
- **npm**: `>= 10`
- **Git**: Đã cấu hình sẵn trong môi trường

## Khởi chạy nhanh (Quick Start)

```bash
# 1. Cài đặt dependencies
npm install

# 2. Tạo file biến môi trường (nếu chưa có)
cp .env.example .env

# 3. Chạy dev server tại http://localhost:5000
npm run dev
```

Mở trình duyệt tại `http://localhost:5000` (hoặc giá trị `PORT` trong `.env`).

## Biến môi trường (`.env`)

Mọi biến `VITE_*` được kiểm tra **fail-fast** ngay khi khởi động tại `src/config/env.ts` bằng Zod v4.

| Biến                | Giá trị mặc định            | Mô tả                                                             |
| ------------------- | --------------------------- | ----------------------------------------------------------------- |
| `PORT`              | `5000`                      | Cổng chạy `vite` dev server và `vite preview` (đọc qua `loadEnv`) |
| `VITE_APP_URL`      | `http://localhost:5000`     | URL gốc của ứng dụng frontend                                     |
| `VITE_API_BASE_URL` | `http://localhost:8000/api` | Base URL cho `httpClient` gọi REST API                            |

## Cấu trúc thư mục & Quy tắc đặt file

```text
riot_template/
├── .github/
│   └── pull_request_template.md   # Mẫu Pull Request cho team
├── .husky/                        # Git hooks (pre-commit, commit-msg)
├── .vscode/                       # Cấu hình formatOnSave & ESLint cho VS Code
├── src/
│   ├── components/
│   │   └── ui/                    # UI primitives dùng chung (ui-button, ui-badge, ui-icon)
│   ├── config/
│   │   └── env.ts                 # Validate biến môi trường bằng Zod (fail-fast)
│   ├── features/
│   │   └── example/               # Feature mẫu theo chuẩn Feature-Based Hybrid
│   │       ├── api/               # Gọi API đặc thù của feature
│   │       ├── components/        # Riot.js v10 SFC của feature
│   │       ├── schemas/           # Zod schemas validate input/output
│   │       ├── services/          # Business logic thuần TypeScript
│   │       └── types/             # TypeScript types/interfaces của feature
│   ├── lib/
│   │   └── http-client.ts         # Fetch wrapper có typed errors & query params
│   ├── styles/
│   │   └── global.css             # Entry Tailwind CSS v4 (@import "tailwindcss")
│   ├── types/
│   │   └── api.ts                 # Kiểu dữ liệu API dùng chung
│   ├── utils/
│   │   └── cn.ts                  # Gộp class Tailwind (clsx + tailwind-merge)
│   ├── app.riot                   # Shell ứng dụng gốc (thin root SFC)
│   ├── main.ts                    # Điểm mount Riot app vào #app
│   └── vite-env.d.ts              # Khai báo module *.riot cho TypeScript
├── AGENTS.md                      # Quy tắc cho AI agents & thành viên team
├── CLAUDE.md                      # Tham chiếu @AGENTS.md
├── eslint.config.mjs              # ESLint Flat Config (TS + .riot + Prettier)
├── tsconfig.json                  # TypeScript Strict + alias @/*
└── vite.config.ts                 # Vite plugin biên dịch .riot + Tailwind v4 + PORT
```

**Quy tắc đặt file**:

- File thuộc một nghiệp vụ cụ thể đặt trong `src/features/<tên-feature>/`.
- UI component tái sử dụng đa feature đặt trong `src/components/ui/`.
- Tuyệt đối dùng cú pháp **Riot.js v10 SFC** hiện đại (`export default { ... }`, chỉ dùng `if`, `each`, `is`, CSS scoped); không dùng cú pháp Riot v3 (`opts`, `this.on('mount')`, `yield`, `mixins`, `riot.tag()`).

## Danh sách npm scripts

| Lệnh                 | Mô tả                                                                      |
| -------------------- | -------------------------------------------------------------------------- |
| `npm run dev`        | Khởi chạy Vite dev server (đọc `PORT` từ `.env`, mặc định `5000`)          |
| `npm run build`      | Kiểm tra TypeScript (`tsc --noEmit`) và build production (`vite build`)    |
| `npm run preview`    | Xem trước bản build production trên cùng cổng cấu hình                     |
| `npm run type-check` | Kiểm tra kiểu TypeScript ở chế độ `strict`                                 |
| `npm run lint`       | Chạy ESLint Flat Config cho toàn bộ `.ts`, `.js`, `.mjs`, `.riot`, `.html` |
| `npm run format`     | Format toàn bộ mã nguồn bằng Prettier + `prettier-plugin-tailwindcss`      |

## Quy ước Conventional Commits

Commit message bắt buộc tuân theo chuẩn **Conventional Commits** (được kiểm tra tự động qua Husky `commit-msg` + `@commitlint/cli`):

```text
<type>(<scope>): <mô tả ngắn>
```

Các `<type>` hợp lệ: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.
Ví dụ: `feat(example): add zod validation to task board`.
