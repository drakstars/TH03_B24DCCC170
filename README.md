# Product Manager (React + TypeScript + Vite)

Ứng dụng quản lý danh sách sản phẩm với CRUD, tìm kiếm, lọc và phân trang.

Quick setup (Windows PowerShell):

```powershell
# install deps
npm install
# run dev server
npm run dev
```

Routes:
- `/` - Trang chủ (danh sách sản phẩm)
- `/products/:id` - Chi tiết
- `/add` - Thêm sản phẩm
- `/edit/:id` - Chỉnh sửa

Notes:
- The app uses Context + useReducer to manage products.
- Initial sample data is in `src/data/initialProducts.ts`.

If you want I can add unit tests or wire up persistence (localStorage) next.
