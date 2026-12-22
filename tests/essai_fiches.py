"""Fiches contacts, jouées comme au doigt à 320, 360, 390, 740 (couché) et 1280 px.
   Capture de mail inventée lue sur place, QR de la fiche relu par zxing-cpp, fichiers Google et vCard vérifiés.
   --reseau : essaie aussi le registre des entreprises, la Base Adresse Nationale et OpenStreetMap (Internet).
   pip install playwright zxing-cpp pillow"""
import os, sys, csv, io, json, threading, functools, http.server, tempfile
import zxingcpp
from PIL import Image, ImageDraw, ImageFont
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); CAP = f'{R}/tests/captures'; os.makedirs(CAP, exist_ok=True); T = tempfile.mkdtemp(); RESEAU = '--reseau' in sys.argv
faux = []
def ok(nom, c, d=''):
    if not c: faux.append(nom)
    print(('  ok  ' if c else 'FAUX  ') + nom + ('' if c else f' : {d}'))
# capture inventée
pol = [os.path.join(r, f) for r, _, fs in os.walk('/usr/share/fonts') for f in fs if f == 'DejaVuSans.ttf'][0]
im = Image.new('RGB', (1080, 1500), 'white'); d = ImageDraw.Draw(im); y = 120
for l in ['Demande de devis', '', 'Bonjour,', 'Pouvez-vous nous chiffrer 200 supports ?', '', 'Cordialement,', '', 'Juliette Exemple', 'Responsable des achats', 'ATELIER DÉMO SAS', '12 rue des Lilas', '91000 Évry-Courcouronnes', 'Standard : 01 60 00 00 00', 'Mobile : 06 12 34 56 78', 'juliette.exemple@atelier-demo.fr', 'www.atelier-demo.fr']:
    d.text((40, y), l, font=ImageFont.truetype(pol, 40), fill=(30, 30, 30)); y += 64
im.save(f'{T}/capture.png')
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(http.server.SimpleHTTPRequestHandler, directory=f'{R}/demo')); srv.RequestHandlerClass.log_message = lambda *a: None
threading.Thread(target=srv.serve_forever, daemon=True).start(); URL = f'http://127.0.0.1:{srv.server_port}/index.html'
DEBORDE = open(f'{R}/tests/essai_ecran.py').read().split('DEBORDE = """')[1].split('"""')[0]
with sync_playwright() as p:
    nav = p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), args=['--no-sandbox'])
    for w, h in [(320, 640), (360, 740), (390, 844), (740, 360), (1280, 800)]:
        c = nav.new_context(viewport={'width': w, 'height': h}, is_mobile=w < 900, has_touch=w < 900, device_scale_factor=2 if w < 900 else 1, accept_downloads=True); g = c.new_page(); err = []; mauvais = []
        g.on('pageerror', lambda e: err.append(str(e))); g.goto(URL); g.add_style_tag(content='[data-outil-debogage]{display:none!important}')
        ouvre = lambda b: g.evaluate("b=>{const d=document.querySelector('[data-bloc='+b+']');if(!d.open)d.querySelector('summary').click()}", b)
        vu = lambda n: (mauvais.extend(n + ' ' + m for m in g.evaluate(DEBORDE)), g.screenshot(path=f'{CAP}/{w}-fiche-{n}.png', full_page=True))
        g.click('[data-ong=fiches]'); vu('vide'); g.click('[data-f=nouvelle]'); vu('nouvelle')
        g.set_input_files('[data-fcapture]', f'{T}/capture.png'); g.wait_for_selector('.cf-trouve', timeout=90000); t = g.inner_text('.cf-trouve')
        ok(f'{w} : capture lue', all(x in t for x in ['Juliette EXEMPLE', 'Responsable des achats', '01 60 00 00 00', '06 12 34 56 78', 'juliette.exemple@atelier-demo.fr', '91000']), t[:300]); vu('trouve')
        g.click('[data-f=prendre]')
        ok(f'{w} : étiquettes', g.input_value('[data-c="tels.0.qui"]') == 'Standard' and g.input_value('[data-c="tels.1.qui"]') == 'Juliette EXEMPLE')
        # compléter à la main
        g.click('[data-bloc=pers] [data-ajout=personnes]'); g.fill('[data-c="personnes.1.prenom"]', 'jean-pierre'); g.fill('[data-c="personnes.1.nom"]', 'martin'); g.locator('[data-c="personnes.1.nom"]').blur(); g.fill('[data-c="personnes.1.fonction"]', 'Chef d\'atelier'); g.fill('[data-c="personnes.0.interets"]', 'pêche, Formule 1')
        ok(f'{w} : Prénom NOM', g.input_value('[data-c="personnes.1.prenom"]') == 'Jean-Pierre' and g.input_value('[data-c="personnes.1.nom"]') == 'MARTIN')
        ouvre('orig'); g.select_option('[data-c="rencontre.type"]', 'Salon'); g.fill('[data-c="rencontre.evenement"]', 'Global Industrie'); g.fill('[data-c="rencontre.nature"]', 'salon de l\'industrie'); g.fill('[data-c="rencontre.date"]', '2026-03-12'); g.fill('[data-c="rencontre.lieu"]', 'Paris Nord Villepinte')
        g.fill('[data-c="donnePar.qui"]', 'Paul MARTIN'); g.fill('[data-c="donnePar.societe"]', 'Société Exemple'); g.fill('[data-c="donnePar.date"]', '2026-12-15')
        ouvre('soc'); g.fill('[data-c="societe.siren"]', '732829320'); g.locator('[data-c="societe.siren"]').blur(); ok(f'{w} : TVA calculée', g.input_value('[data-c="societe.tva"]') == 'FR44732829320', g.input_value('[data-c="societe.tva"]'))
        ouvre('sec'); g.fill('[data-c=ape]', '2562b'); g.locator('[data-c=ape]').blur(); g.click('[data-f=apelib]'); ok(f'{w} : libellé APE', 'Mécanique industrielle' in g.input_value('[data-c=secteur]'))
        ouvre('mach'); g.click('[data-ajout=machines]'); g.fill('[data-c="machines.0.type"]', 'Presse plieuse'); g.fill('[data-c="machines.0.nombre"]', '2'); g.fill('[data-c="machines.0.marque"]', 'Amada'); g.fill('[data-c="machines.0.modele"]', 'HG 1303'); g.fill('[data-c="machines.0.annee"]', '2019'); g.fill('[data-c="machines.0.capacites"]', '130 t × 3 m'); g.select_option('[data-c="machines.0.etat"]', 'Bon état')
        g.click('[data-double="0"]'); g.fill('[data-c="machines.1.type"]', 'Découpe laser tôle'); g.fill('[data-c="machines.1.nombre"]', '1'); g.fill('[data-c="machines.1.marque"]', 'Trumpf'); g.fill('[data-c="machines.1.modele"]', 'TruLaser 3030'); g.wait_for_timeout(500)
        note = g.inner_text('.cf-note'); ordre = [note.find(x) for x in ['🕵️ Contacts', 'Rencontre :', 'Donné par :', '🗂️ Infos société', '🛒 Secteur', '⚙️ Parc Machines', 'Fiche créée']]
        ok(f'{w} : note dans l\'ordre', -1 not in ordre and ordre == sorted(ordre), ordre); ok(f'{w} : machines détaillées', '2 × Presse plieuse – Amada HG 1303 (2019) – 130 t × 3 m – Bon état' in note and 'Découpe laser tôle – Trumpf TruLaser 3030' in note, note[-400:])
        vu('remplie')
        # déplacer une personne par appui long sur la poignée
        g.locator('[data-l=personnes][data-i="0"]').scroll_into_view_if_needed(); g.evaluate('scrollBy(0, 120)')
        a = g.locator('[data-grip="personnes.1"]').bounding_box(); b = g.locator('[data-l=personnes][data-i="0"]').bounding_box(); g.mouse.move(a['x'] + 12, a['y'] + 20); g.mouse.down(); g.wait_for_timeout(450)
        for k in range(60):   # vers le haut : l'écran défile tout seul près du bord
            g.mouse.move(b['x'] + 60, max(30, b['y'] + 30) + (k % 2)); g.wait_for_timeout(16)
            if g.evaluate("()=>{const c=document.querySelector('.cf-cible');return !!c&&c.dataset.i==='0'}"): break
            b = g.locator('[data-l=personnes][data-i="0"]').bounding_box()
        g.mouse.up()
        ok(f'{w} : personne déplacée', g.input_value('[data-c="personnes.0.nom"]') == 'MARTIN'); g.click('[data-grip="personnes.1"]')
        # fichiers
        with g.expect_download() as dl: g.click('[data-f=csv]')
        f = f'{T}/{w}.csv'; dl.value.save_as(f); r = list(csv.DictReader(io.open(f, encoding='utf-8-sig')))[0]
        ok(f'{w} : fichier Google', r['First Name'] == 'Jean-Pierre' and r['Last Name'] == 'MARTIN' and r['Phone 1 - Label'] == 'Standard' and r['Phone 2 - Label'] == 'Juliette EXEMPLE' and r['Phone 2 - Value'] == '+33 6 12 34 56 78' and '⚙️ Parc Machines' in r['Notes'] and r['Custom Field 1 - Label'] == 'N° TVA' and r['Custom Field 1 - Value'] == 'FR44732829320' and r['Custom Field 3 - Label'] == 'Rencontre', {k: v for k, v in r.items() if v and 'Notes' not in k})
        with g.expect_download() as dl: g.click('[data-f=vcf]')
        v = open(dl.value.path(), encoding='utf-8', newline='').read(); ok(f'{w} : vCard', 'item1.X-ABLabel:Standard' in v and 'NOTE:🕵️ Contacts' in v and '\r\n' in v, v[:400])
        # QR de la fiche
        g.click('[data-f=qr]'); g.wait_for_selector('.cq-vue svg'); vu('qr'); av = g.inner_text('[data-avis]')
        with g.expect_download() as dl: g.click('[data-s=png]')
        z = zxingcpp.read_barcodes(Image.open(dl.value.path())); ok(f'{w} : QR relu, note entière', z and 'NOTE:🕵️ Contacts' in z[0].text and 'TruLaser 3030' in z[0].text and 'Paris Nord Villepinte' in z[0].text, (av, z and z[0].text[-200:]))
        g.check('[data-court]'); g.wait_for_timeout(200); ok(f'{w} : note courte, correction gardée', 'baissée' not in g.inner_text('[data-avis]'), g.inner_text('[data-avis]'))
        g.click('[data-fich=modifier]'); ok(f'{w} : retour à la fiche', g.locator('.cf-barre h2').inner_text() == 'Jean-Pierre MARTIN')
        g.click('[data-f=liste]'); ok(f'{w} : liste', 'Jean-Pierre MARTIN' in g.inner_text('.cf-li')); vu('liste')
        g.reload(); g.click('[data-ong=fiches]'); ok(f'{w} : fiche gardée', g.locator('.cf-li li').count() == 1)
        g.click('.cf-o'); g.click('[data-f=supprimer]'); n = g.locator('.cf-li li').count(); g.click('.cq-info button'); ok(f'{w} : supprimer puis annuler', n == 0 and g.locator('.cf-li li').count() == 1)
        if RESEAU and w == 390:
            g.click('.cf-o'); ouvre('auto')
            g.fill('[data-coller]', 'https://www.google.com/maps/place/Manufacture+Michelin/@45.79,3.11,17z/data=!3m1!4b1!4m6!3m5!1s0x47f71bdd7f2e8507:0x3994306038a06f22!8m2!3d45.795654!4d3.114809'); g.click('[data-f=analyser]')
            g.wait_for_selector('.cf-res, .cf-trouve', timeout=40000); ok('lien Maps : plusieurs sociétés proposées', g.locator('[data-soci]').count() > 1); g.click('[data-soci="0"]'); t = g.inner_text('.cf-trouve')
            ok('lien Maps : registre et adresse', '855200507' in t and 'FR33855200507' in t and '63100' in t and 'Siège' in t and 'Établissement' in t, t[:600]); vu('maps')
        ok(f'{w} : rien ne sort, cibles de 44 px', not mauvais, mauvais[:6]); ok(f'{w} : aucune erreur', not err, err[:3]); c.close()
    nav.close()
srv.shutdown(); print('\nProblèmes :', len(faux), faux); sys.exit(bool(faux))
