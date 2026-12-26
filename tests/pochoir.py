"""Pochoirs et DXF relus : la plaque tient en un seul morceau, et le code peint à travers se lit encore.
   pip install ezdxf zxing-cpp opencv-python-headless numpy"""
import subprocess, json, random, io, os, sys, base64
import numpy as np, cv2, ezdxf, zxingcpp
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); random.seed(7)
mot = lambda n: ''.join(random.choice('abcdefghijkmnpqrstuvwxyz0123456789/:.-') for _ in range(n))
cas = []
for n in (5, 14, 25, 40, 70, 110, 180, 300):
    for niv in ('M', 'H'):
        for pont in (.2, .3): cas.append(('qr', mot(n), dict(niveau=niv), pont))
for t in ('https://example.org/', 'WIFI:T:WPA;S:Atelier;P:motdepasse;;', 'A15-0042'):
    for pont in (.2, .3): cas.append(('qr', t, dict(niveau='H'), pont))
for n in (4, 10, 20, 40, 90):
    for pont in (.2, .3): cas.append(('datamatrix', mot(n), {}, pont))
cas += [('code128', 'A15-0042', {}, .3), ('ean13', '200000000001', {}, .3)]
js = """const C=require('%s/dist/codes.js');const cas=JSON.parse(require('fs').readFileSync(0,'utf8'));const b=u=>Buffer.from(u).toString('base64');
console.log(JSON.stringify(cas.map(([t,x,o,pont])=>{const c=C.encodeurs[t](x,o),op={largeur:150,hauteur:c.barres?60:0},p=C.pochoir(c,Object.assign({pont,bord:10},op));return {p:b(C.pochoirDxf(p)),d:b(C.dxf(c,op)),ponts:p.ponts,trous:p.trous.length,mod:p.module,L:p.L,H:p.H}})))""" % R
r = json.loads(subprocess.run(['node', '-e', js], input=json.dumps(cas), capture_output=True, text=True, check=True).stdout)
F = {'qr': zxingcpp.BarcodeFormat.QRCode, 'datamatrix': zxingcpp.BarcodeFormat.DataMatrix, 'code128': zxingcpp.BarcodeFormat.Code128, 'ean13': zxingcpp.BarcodeFormat.EAN13}
def lire_dxf(b):
    d = ezdxf.read(io.StringIO(base64.b64decode(b).decode('utf-8').replace('\r', ''))); a = d.audit(); assert not a.errors, a.errors
    o = {}
    for e in d.modelspace().query('POLYLINE'): assert e.is_closed; o.setdefault(e.dxf.layer, []).append(np.array([(v.dxf.location.x, v.dxf.location.y) for v in e.vertices]))
    return o
def dessine(boucles, L, H, k): 
    im = np.full((int(H * k), int(L * k)), 255, np.uint8); cv2.fillPoly(im, [np.round(np.column_stack((b[:, 0] * k, (H - b[:, 1]) * k))).astype(np.int32) for b in boucles], 0); return im
def lu(im, t): return [x.text for x in zxingcpp.read_barcodes(im, formats=F[t])]
ko = 0; flou = 0
for (t, x, o, pont), z in zip(cas, r):
    k = 24 / z['mod'] if t in ('qr', 'datamatrix') else 12
    P = lire_dxf(z['p']); im = dessine(P['DECOUPE'], z['L'], z['H'], k)
    n, _, st, _ = cv2.connectedComponentsWithStats((im > 0).astype(np.uint8), connectivity=4); morceaux = sum(1 for i in range(1, n) if st[i, 4] > 20)
    def peinture(bave, flou):
        e = int(round(bave * 24)); u = cv2.erode(im, np.ones((e * 2 + 1,) * 2, np.uint8)) if e and t in ('qr', 'datamatrix') else im
        return lu(cv2.resize(cv2.GaussianBlur(u, (0, 0), flou * min(24, z['mod'] * k) if t in ('qr', 'datamatrix') else flou * z['mod'] * k * .6), None, fx=.35, fy=.35, interpolation=cv2.INTER_AREA), t)
    a, b = peinture(.08, .15), peinture(.14, .3)   # la peinture bave un peu, puis plus
    N = lire_dxf(z['d'])['CODE']; xy = np.vstack(N); H0 = xy[:, 1].max() + 20; c = lu(cv2.resize(dessine([q + [10, 0] for q in N], 170, H0 + 10, k), None, fx=.35, fy=.35, interpolation=cv2.INTER_AREA), t)
    att = lambda l: any(y.startswith(x) for y in l)
    mal = [m for m, v in (('%d morceaux' % morceaux, morceaux == 1), ('peint proprement : illisible', att(a)), ('peint avec bavures : illisible', att(b)), ('DXF illisible', att(c))) if not v]
    if mal: ko += 1; print('KO', t, len(x), o, pont, z['ponts'], mal)
print(len(cas), 'pochoirs :', ko, 'en défaut'); sys.exit(1 if ko else 0)
