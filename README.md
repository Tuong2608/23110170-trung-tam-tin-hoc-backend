# Backend Trung tâm Đào tạo Tin học (Node.js + Express)

- **Sinh viên thực hiện:** Trần Văn Tường — `23110170`
- **GitHub Repository:** https://github.com/Tuong2608/23110170-trung-tam-tin-hoc-backend
- **Backend URL (Render):** *(Sẽ cập nhật sau khi triển khai trên Render)*

## Danh sách API Endpoints

| Chức năng | Method | Endpoint | Mô tả |
| :--- | :--- | :--- | :--- |
| Giới thiệu API | `GET` | `/` | Thông tin tổng quan các endpoint |
| Kiểm tra Server | `GET` | `/health` | Kiểm tra trạng thái hoạt động của Server |
| Thông tin trung tâm | `GET` | `/api/center` | Lấy tên, địa chỉ, số điện thoại và email trung tâm |
| Danh sách khóa học | `GET` | `/api/courses` | Lấy toàn bộ danh sách khóa học |
| Lọc khóa học đang mở | `GET` | `/api/courses?status=true` | Lọc khóa học theo trạng thái (`status=true` / `false` hoặc `open=true`) |
| Tìm kiếm khóa học | `GET` | `/api/courses/search?name=React` | Tìm theo tên khóa học, không phân biệt chữ hoa/thường |
| Chi tiết khóa học | `GET` | `/api/courses/:id` | Lấy thông tin chi tiết 1 khóa học theo `id`, trả `404` nếu không tồn tại |

## Cấu trúc đối tượng Khóa học

- `id` (Number): Mã khóa học
- `courseName` (String): Tên khóa học
- `duration` (Number): Thời lượng (giờ)
- `tuition` (Number): Học phí
- `description` (String): Mô tả khóa học
- `status` (Boolean): Trạng thái mở lớp (`true`: đang mở, `false`: đã đóng)

## Hướng dẫn chạy Local & Kiểm thử

```bash
# Cài đặt thư viện
npm install

# Chạy server (mặc định http://localhost:3000)
npm start

# Chạy bộ test tự động
npm test
```

## Kiểm thử bằng Postman

Import file `postman_collection.json` vào Postman để chạy đầy đủ các request kiểm thử (bao gồm test assertions tự động). Cập nhật biến collection `baseUrl` thành URL Render khi kiểm thử trên Internet.

## Triển khai lên Render

Dự án đã có sẵn file `render.yaml` hỗ trợ triển khai nhanh trên Render:
- **Runtime:** Node
- **Build Command:** `npm install`
- **Start Command:** `npm start`
- **Health Check Path:** `/health`
