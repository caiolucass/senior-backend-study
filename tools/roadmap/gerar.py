"""Gera site/roadmap/index.html a partir de specs/ e site/animacoes/index.html.
Uso: python tools/roadmap/gerar.py [URL_DAS_ANIMACOES]  (padrão: ../animacoes/)"""
import re, json, glob, os, sys, datetime
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
S = os.path.join(ROOT, 'specs')
anim = sys.argv[1] if len(sys.argv) > 1 else '../animacoes/'
st = {}
for l in open(os.path.join(S, 'README.md'), encoding='utf-8'):
    m = re.match(r'\| (\d{3}) \| (.+?) \| (.+?) \|', l)
    if m: st[m.group(1)] = (m.group(2), m.group(3))
out = []
for d in sorted(glob.glob(os.path.join(S, '0*/'))):
    n = os.path.basename(os.path.normpath(d))[:3]
    sp = open(d + 'spec.md', encoding='utf-8').read()
    pl = open(d + 'plan.md', encoding='utf-8').read() if os.path.exists(d + 'plan.md') else ''
    obj = re.search(r'## Objetivo da semana\s+(.+?)\n\n', sp, re.S)
    rows = []
    sec = re.search(r'## Distribuição[^\n]*\n(.*?)(\n## |\Z)', pl, re.S)
    if sec:
        for l in sec.group(1).split('\n'):
            c = [x.strip() for x in l.strip().strip('|').split('|')]
            if l.startswith('|') and len(c) >= 3 and not set(c[0]) <= set('-: ') and c[0] not in ('Dia', 'Sábado', 'Simulação', '#'):
                rows.append(c)
    o = (obj.group(1).strip() if obj else '').replace('No fim da semana, eu devo conseguir ', '').rstrip('.')
    out.append({'n': n, 'tema': st.get(n, ('', ''))[0], 'status': st.get(n, ('', ''))[1], 'obj': o, 'dias': rows})
page = open(os.path.join(ROOT, 'site', 'animacoes', 'index.html'), encoding='utf-8').read()
media, names = {}, {}
for m in re.finditer(r"\{id:'([^']+)',name:'([^']+)',ses:'[^']*',spec:'(\d{3})'", page):
    names[m.group(1)] = m.group(2); media.setdefault(m.group(3), []).append(m.group(1))
t = open(os.path.join(os.path.dirname(__file__), 'template.html'), encoding='utf-8').read()
hoje = datetime.date.today().strftime('%d/%m/%Y')
t = (t.replace('__DATA__', json.dumps(out, ensure_ascii=False)).replace('__MEDIA__', json.dumps(media))
      .replace('__AREAS__', open(os.path.join(os.path.dirname(__file__), 'areas.json'), encoding='utf-8').read()).replace('__NAMES__', json.dumps(names, ensure_ascii=False)).replace('__ANIM__', anim).replace('__HOJE__', hoje))
dst = os.path.join(ROOT, 'site', 'roadmap', 'index.html')
os.makedirs(os.path.dirname(dst), exist_ok=True)
open(dst, 'w', encoding='utf-8').write(t)
print('roadmap:', dst, '| temas com animação:', len(names))
