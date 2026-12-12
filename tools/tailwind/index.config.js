// Dựng css/tw-index.css (thay cho cdn.tailwindcss.com). Chạy lại khi thêm class Tailwind mới — xem README.md
const r = p => require('path').resolve(__dirname, '../..', p).replace(/\\/g, '/');
module.exports = {
  content: [r('luyen-tap.html'), r('js/**/*.js'), r('data/*.js'), r('learn/js/storage.js'), r('maytinh580/js/mn/mn-quest*.js')],
  theme: { extend: { colors: { brand: { 50: '#eff6ff', 100: '#dbeafe', 500: '#3b82f6', 600: '#2563eb', 700: '#1d4ed8', 800: '#1e40af', 900: '#1e3a8a' } } } }
};
