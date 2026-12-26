"""Écran : chaque usage est joué comme au doigt, puis les fichiers produits sont relus par un autre décodeur (zxing-cpp).
pip install playwright zxing-cpp pillow ; poppler pour le PDF."""
import os, io, subprocess, sys, tempfile
import zxingcpp
from PIL import Image
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); CAP = f'{R}/tests/captures'; os.makedirs(CAP, exist_ok=True)
faux = []; T = tempfile.mkdtemp()
def ok(nom, c, d=''):
    if not c: faux.append(nom)
    print(('  ok  ' if c else 'FAUX  ') + nom + ('' if c else f' : {d}'))
lu = lambda im: [(r.format.name, r.text) for r in zxingcpp.read_barcodes(im)]
DEBORDE = """()=>{const w=innerWidth,o=[];document.querySelectorAll('.cq *').forEach(e=>{const s=getComputedStyle(e),r=e.getBoundingClientRect();if(!r.width||e.closest('svg')||s.position==='fixed')return;if(r.right>w+1||r.left<-1)o.push('sort '+(e.className||e.tagName)+' '+Math.round(r.right));
 if((e.tagName==='BUTTON'||e.tagName==='SELECT')&&(r.height<43.5||r.width<43.5))o.push('petit '+(e.textContent||e.tagName).slice(0,20)+' '+Math.round(r.width)+'x'+Math.round(r.height));
 if(e.tagName==='BUTTON'&&e.scrollWidth>e.clientWidth+1&&!e.querySelector('b'))o.push('coupé '+e.textContent.slice(0,20))});if(document.documentElement.scrollWidth>w)o.push('page large');return o}"""
CAS = [('texte', {'t': 'PIÈCE 0042 · lot 7'}), ('url', {'u': 'exemple.fr/notice?x=1&y=2'}), ('ref', {'r': 'A15-0042', 'd': 'Bride tournée Ø 120'}), ('wifi', {'s': 'Atelier;1', 'p': 'clé "test"'}),
       ('tel', {'n': '01 00 00 00 00'}), ('sms', {'n': '0600000000', 'm': 'Arrivé'}), ('mail', {'a': 'a@exemple.fr', 's': 'Été'}),
       ('geo', {'la': '48,6367', 'lo': '2,2453'}), ('agenda', {'t': 'Contrôle grue', 'd': '2027-01-12T08:00', 'f': '2027-01-12T09:30'}), ('sepa', {'n': 'Atelier Démo', 'i': 'FR76 3000 6000 0112 3456 7890 189', 'm': '12,50', 'r': 'Facture 1'})]
with sync_playwright() as p:
    nav = p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), args=['--no-sandbox'])
    for w, h in [(320, 640), (360, 740), (390, 844), (740, 360), (1280, 800)]:
        c = nav.new_context(viewport={'width': w, 'height': h}, is_mobile=w < 900, has_touch=w < 900, device_scale_factor=2 if w < 900 else 1, accept_downloads=True); g = c.new_page(); err = []
        g.on('pageerror', lambda e: err.append(str(e))); g.goto('file://' + R + '/demo/index.html'); g.add_style_tag(content='[data-outil-debogage]{display:none!important}')
        def telecharge(bouton, nom):
            if not g.locator(bouton).is_visible(): g.locator('[data-enr]').click()   # les formats sont derrière « Enregistrer »
            with g.expect_download() as d: g.locator(bouton).click()
            f = f'{T}/{w}-{nom}'; d.value.save_as(f); return f, d.value.suggested_filename
        mauvais = []; nonlu = []
        for t, v in CAS:
            g.locator(f'[data-type={t}]').click()
            for k, x in v.items(): g.locator(f'[data-k={k}]').fill(x)
            g.locator(f'[data-k={list(v)[-1]}]').blur(); mauvais += [t + ' ' + m for m in g.evaluate(DEBORDE)]
            if w == 360 or t == 'wifi':
                f, n = telecharge('[data-s=png]', t + '.png'); att = g.evaluate('([t])=>{const v={};document.querySelectorAll("[data-k]").forEach(e=>v[e.dataset.k]=e.type==="checkbox"?e.checked:e.value);return Codes.contenu(t).faire(v)}', [t]); r = lu(Image.open(f))
                if not r or r[0][1].replace('\r', '') != att: nonlu.append((t, r, att))
            if w in (320, 1280) and t in ('ref', 'wifi'): g.screenshot(path=f'{CAP}/{w}-{t}.png', full_page=True)
        ok(f'{w} : rien ne sort de l\'écran, cibles de 44 px', not mauvais, mauvais[:6]); ok(f'{w} : images relues', not nonlu, nonlu[:2])
        g.locator('[data-type=ref]').click()
        for s in ('datamatrix', 'code128', 'qr'):
            g.locator(f'[data-seg=sorte] [data-v={s}]').click(); f, n = telecharge('[data-s=png]', s + '.png'); r = lu(Image.open(f)); ok(f'{w} : {s} relu en image', r and 'A15-0042' in r[0][1], r)
            f, n = telecharge('[data-s=pdf]', s + '.pdf'); subprocess.run(['pdftoppm', '-r', '400', '-png', '-singlefile', f, f[:-4]], check=True); r = lu(Image.open(f[:-4] + '.png')); ok(f'{w} : {s} relu en PDF', r and 'A15-0042' in r[0][1], r)
        g.locator('[data-type=texte]').click(); g.locator('[data-seg=sorte] [data-v=ean13]').click(); g.locator('[data-k=t]').fill('376000000001'); f, _ = telecharge('[data-s=png]', 'ean.png'); r = lu(Image.open(f)); ok(f'{w} : EAN-13 relu', r and r[0][1].startswith('376000000001'), r)
        g.screenshot(path=f'{CAP}/{w}-ean.png', full_page=True)
        g.locator('[data-k=t]').fill('3760000000019'); ok(f'{w} : clé EAN fausse signalée', 'À corriger' in g.locator('[data-avis]').inner_text() and g.locator('[data-s=png]').is_disabled(), g.locator('[data-avis]').inner_text())
        g.locator('[data-seg=sorte] [data-v=qr]').click()
        # avertissements
        g.locator('[data-k=t]').fill('lot ' * 60); g.locator('summary').click(); g.locator('[data-d=largeur]').fill('15'); ok(f'{w} : trop petit signalé', 'Trop petit' in g.locator('[data-avis]').inner_text())
        g.locator('[data-d=couleur]').evaluate("e=>{e.value='#dddddd';e.dispatchEvent(new Event('input',{bubbles:true}))}"); ok(f'{w} : contraste signalé', 'contraste' in g.locator('[data-avis]').inner_text()); mauvais = g.evaluate(DEBORDE); ok(f'{w} : réglages ouverts sans débordement', not mauvais, mauvais[:5]); g.screenshot(path=f'{CAP}/{w}-reglages.png', full_page=True)
        # série
        g.locator('[data-ong=serie]').click(); g.locator('[data-sk=texte]').fill('Contenu\tLégende\tCopies\nA15-0042\tBride tournée\t2\nA15-0043\tFlasque\nBENNE-07\tGravats 15 m³'); g.locator('[data-sk=depart]').fill('1'); g.wait_for_timeout(350)
        ok(f'{w} : 4 étiquettes comptées', '4 étiquettes sur 1 page' in g.locator('[data-bilan] .cq-fiche').inner_text(), g.locator('[data-bilan] .cq-fiche').inner_text()); mauvais = g.evaluate(DEBORDE); ok(f'{w} : série sans débordement', not mauvais, mauvais[:5]); g.screenshot(path=f'{CAP}/{w}-serie.png', full_page=True)
        f, _ = telecharge('[data-planche]', 'planche.pdf'); subprocess.run(['pdftoppm', '-r', '300', '-png', '-singlefile', f, f[:-4]], check=True); im = Image.open(f[:-4] + '.png'); r = sorted(x[1] for x in lu(im)); ok(f'{w} : planche relue, A4', r == ['A15-0042', 'A15-0042', 'A15-0043', 'BENNE-07'] and abs(im.width - 2480) < 4, (r, im.size))
        # lire
        g.locator('[data-ong=lire]').click(); g.locator('[data-fl="2"]').set_input_files(f'{T}/{w}-wifi.png'); g.wait_for_selector('.cq-res', timeout=20000); t = g.locator('.cq-res').inner_text(); ok(f'{w} : Wi-Fi lu', 'Atelier;1' in t, t); mauvais = g.evaluate(DEBORDE); ok(f'{w} : lecture sans débordement', not mauvais, mauvais[:5]); g.screenshot(path=f'{CAP}/{w}-lire.png', full_page=True)
        g.locator('[data-lr]').first.click(); ok(f'{w} : code repris', 'WIFI:' in g.evaluate('[...document.querySelectorAll("[data-k]")].map(e=>e.value).join("|")') or 'Atelier' in g.evaluate('[...document.querySelectorAll("[data-k]")].map(e=>e.value).join("|")'))
        # historique
        g.locator('[data-ong=histo]').click(); n = g.locator('.cq-l li').count(); mauvais = g.evaluate(DEBORDE); ok(f'{w} : historique ({n}) sans débordement', n >= 4 and not mauvais, mauvais[:5]); g.screenshot(path=f'{CAP}/{w}-historique.png', full_page=False)
        g.locator('[data-hx]').first.click(); m = g.locator('.cq-l li').count(); g.locator('.cq-info button').click(); ok(f'{w} : retirer puis annuler', m == n - 1 and g.locator('.cq-l li').count() == n)
        g.reload(); g.locator('[data-ong=histo]').click(); ok(f'{w} : historique gardé après fermeture', g.locator('.cq-l li').count() == n); ok(f'{w} : aucune erreur', not err, err[:3]); c.close()
    # appui long pour déplacer
    c = nav.new_context(viewport={'width': 390, 'height': 800}); g = c.new_page(); g.goto('file://' + R + '/demo/index.html'); a = g.locator('[data-type=wifi]').bounding_box(); b = g.locator('[data-type=texte]').bounding_box()
    g.mouse.move(a['x'] + 20, a['y'] + 20); g.mouse.down(); g.wait_for_timeout(550); g.mouse.move(b['x'] + 30, b['y'] + 20, steps=4); g.mouse.up(); ok('appui long : tuile déplacée', g.locator('[data-type]').first.get_attribute('data-type') == 'wifi'); g.reload(); ok('ordre gardé', g.locator('[data-type]').first.get_attribute('data-type') == 'wifi')
    # photos difficiles
    q = Image.open(f'{T}/360-ref.png').convert('RGB'); essais = {'tournée de 20°': q.rotate(20, expand=True, fillcolor='#b9b2a8'), 'petite dans une grande image': None, 'sur le côté': q.rotate(90, expand=True)}
    f = Image.new('RGB', (3000, 2200), '#a8a098'); f.paste(q.resize((520, int(520 * q.height / q.width))), (1300, 800)); essais['petite dans une grande image'] = f
    g.locator('[data-ong=lire]').click()
    for n, im in essais.items(): im.save(f'{T}/x.jpg', quality=80); g.locator('[data-fl="2"]').set_input_files(f'{T}/x.jpg'); g.wait_for_function("()=>document.querySelector('.cq-res')||document.querySelector('[data-lu] .cq-avis')", timeout=30000); ok('photo ' + n, g.locator('.cq-res').count() == 1)
    nav.close()
print('\nProblèmes :', len(faux), faux); sys.exit(bool(faux))
