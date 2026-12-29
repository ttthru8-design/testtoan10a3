"""Nén các lớp PNG do dung.node.js dựng thành WebP cho web: python tools/hanh-trinh/nen.py <thư mục PNG>
Mỗi lớp có hai bản: bản thường và bản -m (điện thoại, chế độ nhẹ). Bảy hành tinh ghép thành một dải."""
import os, sys
from PIL import Image
src = sys.argv[1]; out = os.path.join(os.path.dirname(__file__), '..', '..', 'images', 'hanh-trinh'); os.makedirs(out, exist_ok=True)
def save(im, name, q):
    p = os.path.join(out, name + '.webp'); im.save(p, 'WEBP', quality=q, alpha_quality=88, method=6); print(name, im.size, os.path.getsize(p) // 1024, 'KB')
op = lambda n: Image.open(os.path.join(src, n + '.png'))
save(op('troi').convert('RGB'), 'troi', 76); save(op('troi-m').convert('RGB'), 'troi-m', 74)
for n, w in [('tru', 900), ('vong', 900), ('vong-trong', 640), ('vong-nho', 560), ('dat', 1100), ('trang', 300)]:
    im = op(n).convert('RGBA'); save(im, n, 80); save(im.resize((w, round(im.height * w / im.width)), Image.LANCZOS), n + '-m', 78)
ids = ['math', 'physics', 'chemistry', 'biology', 'english', 'literature', 'history']; S = Image.new('RGBA', (240 * 7, 240))
for i, s in enumerate(ids): S.paste(op('ht-' + s).convert('RGBA').resize((240, 240), Image.LANCZOS), (240 * i, 0))
save(S, 'hanh-tinh', 84)
