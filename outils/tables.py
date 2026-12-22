#!/usr/bin/env python3
"""Fabrique src/46-tables.js : libellés NAF rév. 2 (Insee, Licence Ouverte), à partir de naf2008_liste_n5.xls.
   curl -O https://www.insee.fr/fr/statistiques/fichier/2120875/naf2008_liste_n5.xls ; python3 outils/tables.py naf2008_liste_n5.xls"""
import json, os, sys, xlrd
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
s = xlrd.open_workbook(sys.argv[1]).sheet_by_index(0); naf = {}
for r in range(3, s.nrows):
    c, l = s.row_values(r)[:2]
    if c and l: naf[c.strip()] = l.strip()
open(f'{R}/src/46-tables.js', 'w').write('  /* Libellés NAF rév. 2 (Insee, Licence Ouverte 2.0), fabriqués par outils/tables.py. */\n  Codes.NAF = ' + json.dumps(naf, ensure_ascii=False, separators=(',', ':')) + ';\n')
print(len(naf), 'codes NAF')
