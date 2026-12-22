#!/usr/bin/env python3
"""Assemble src/*.js dans dist/codes.js (un seul nom global : Codes), puis la page de démonstration."""
import glob, os, shutil
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); V = open(f'{R}/VERSION').read().strip()
corps = '\n'.join(open(f).read().rstrip() for f in sorted(glob.glob(f'{R}/src/*.js')))
js = f"/* Appli-qr-code {V} : fabriquer et lire des codes. Fichier produit par outils/construire.py : ne pas modifier ici. */\nvar Codes = (function () {{\n  'use strict';\n{corps}\n  Codes.VERSION = '{V}';\n  return Codes;\n}})();\nif (typeof module !== 'undefined') module.exports = Codes;\n"
os.makedirs(f'{R}/dist', exist_ok=True); open(f'{R}/dist/codes.js', 'w').write(js)
modele = open(f'{R}/demo/modele.html').read()
lib = '/* Lecture : ZXing pour JavaScript 0.23.0, licence Apache 2.0, voir docs/LICENCES-TIERCES.md */\n' + open(f'{R}/lecteur/zxing.min.js').read().strip() + '\n' + open(f'{R}/lecteur/adaptateur.js').read()
open(f'{R}/dist/lecteur.js', 'w').write(lib); deb = open(f'{R}/demo/debogage.js').read() if os.path.exists(f'{R}/demo/debogage.js') else ''
page = modele.replace('/*CODES*/', js.replace('</script', '<\\/script')).replace('/*LECTEUR*/', lib.replace('</script', '<\\/script')).replace('/*DEBOGAGE*/', deb.replace('</script', '<\\/script')).replace('{{VERSION}}', V)
open(f'{R}/demo/index.html', 'w').write(page); import shutil
for d in (f'{R}/dist/ocr', f'{R}/demo/ocr'):
    shutil.rmtree(d, ignore_errors=True); shutil.copytree(f'{R}/lecteur/ocr', d)
print('dist/codes.js', len(js) // 1024, 'Ko ; demo', len(page) // 1024, 'Ko')
