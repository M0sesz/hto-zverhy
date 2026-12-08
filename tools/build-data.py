#!/usr/bin/env python3
"""Збирає js/audio-data.js та js/images-data.js з папок audio/ і images/.
Запуск:  python3 tools/build-data.py          — оновити дані
         python3 tools/build-data.py --single — ще й зібрати один файл dist/khto-zverkhu.html
Ключ звуку = назва mp3 без розширення (intro, questions, song1 ...)."""
import base64, json, os, sys
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def b64(path): return base64.b64encode(open(path, 'rb').read()).decode()
aud = {f[:-4]: b64(f'{root}/audio/{f}') for f in sorted(os.listdir(f'{root}/audio')) if f.lower().endswith('.mp3')}
mime = {'jpg': 'image/jpeg', 'jpeg': 'image/jpeg', 'png': 'image/png', 'webp': 'image/webp', 'gif': 'image/gif'}
img = {}
for f in sorted(os.listdir(f'{root}/images')):
    ext = f.rsplit('.', 1)[-1].lower()
    if ext in mime: img['images/' + f] = f'data:{mime[ext]};base64,' + b64(f'{root}/images/{f}')
open(f'{root}/js/audio-data.js', 'w').write('const AUD=' + json.dumps(aud) + ';\n')
open(f'{root}/js/images-data.js', 'w').write('const IMG=' + json.dumps(img) + ';\n')
print('audio:', ', '.join(aud) or '—'); print('images:', ', '.join(img) or '—')
if '--single' in sys.argv:
    h = open(f'{root}/index.html', encoding='utf-8').read()
    css = open(f'{root}/css/style.css', encoding='utf-8').read()
    js = ''.join(open(f'{root}/js/{n}.js', encoding='utf-8').read() + '\n' for n in ['audio-data', 'images-data', 'content', 'app'])
    h = h.replace('<link rel="stylesheet" href="css/style.css">', '<style>\n' + css + '</style>')
    h = h.split('<script src=')[0] + '<script>\n' + js + '</script>\n</body>\n</html>\n'
    os.makedirs(f'{root}/dist', exist_ok=True)
    open(f'{root}/dist/khto-zverkhu.html', 'w', encoding='utf-8').write(h)
    print('single file: dist/khto-zverkhu.html')
