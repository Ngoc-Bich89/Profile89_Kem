# Portfolio – Nguyen Le Ngoc Bich (React + Vite)

## Chạy
```sh
npm install
npm run dev      # http://localhost:5173
npm run build    # xuất ra thư mục dist/
npm run preview  # xem thử bản build
```

## Cấu trúc
- `src/data.js` – toàn bộ nội dung CV (sửa ở đây để cập nhật portfolio)
- `src/components/` – Nav, Hero, FlowDiagram (sơ đồ BPMN), Figures, Experience (timeline + công việc), Skills, Education, Footer
- `src/styles.css` – giao diện, responsive, chế độ sáng/tối

## Deploy
Upload thư mục `dist/` lên GitHub Pages, Netlify hoặc Vercel (`base: './'` nên chạy được ở thư mục con).
