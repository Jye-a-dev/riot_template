## Mô tả thay đổi

<!-- Tóm tắt ngắn gọn mục đích của PR và vấn đề được giải quyết -->

## Loại thay đổi

- [ ] `feat`: Tính năng mới
- [ ] `fix`: Sửa lỗi
- [ ] `refactor`: Tái cấu trúc mã nguồn (không đổi hành vi)
- [ ] `docs`: Cập nhật tài liệu
- [ ] `chore`: Cập nhật cấu hình, tooling, dependencies

## Checklist kiểm tra

- [ ] Tuân thủ Riot.js v10 SFC hiện đại (`export default { ... }`, chỉ dùng `if`, `each`, `is`, không dùng Riot v3 legacy).
- [ ] Đặt file đúng cấu trúc Feature-Based Hybrid (`src/features/<feature>/`, `src/components/ui/`).
- [ ] Đã cập nhật `.env.example` nếu có thêm biến môi trường mới trong `src/config/env.ts`.
- [ ] Đã chạy `npm run type-check` (0 lỗi).
- [ ] Đã chạy `npm run lint` (0 lỗi / 0 cảnh báo).
- [ ] Đã chạy `npx prettier --check .` và `npm run build` thành công.
