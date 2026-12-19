"""Relecture de 449 codes par zxing-cpp. pip install zxing-cpp numpy"""
import subprocess,json,random,zxingcpp,numpy as np,sys,os
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
random.seed(4)
A="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 $%*+-./:"
cas=[]
import itertools
# QR : toutes les versions x niveaux
for v in range(1,41):
    for n in 'LMQH': cas.append(('qr','PIECE %d %s'%(v,n),dict(niveau=n,version=v,monter=False)))
for t in ['7','12345678901234567890','HELLO WORLD 2026/%:','Bonjour, été à Noël — 25 € 😀','a','x'*2000,'0'*7089,'A'*4296,'é'*600,'WIFI:T:WPA;S:Atelier;P:mot de passe;;']:
    for n in ('L','H'):
        cas.append(('qr',t,dict(niveau=n)))
L=[1,2,3,5,6,8,9,12,14,18,22,30,36,44,62,86,114,144,174,204,280,368,456,576,696,816,1050,1304]
for k in L: cas.append(('datamatrix',''.join(random.choice('abcdefghij!;')for _ in range(k)),{}))
for t in ['12345678','REF A15 BENNE 2026','0123456789'*20,'PIECE-0042/B','Été à Noël','Bonjour € 😀 ok','ABCDEF','ABCDEFG','ABCDEFGH','é'*300,'abc\x00\xff']: cas.append(('datamatrix',t,{}))
for k in (1,5,9,14,20,30,47): cas.append(('datamatrix',''.join(random.choice('abcxyz')for _ in range(k)),dict(rectangle=True)))
for t in ['A','12','123','1234','AB1234CD','0042','Abc-123456-xyz','Line\tTab 99','12345A','~{|}','99'*20,'a1b2c3','ABC\x01def']: cas.append(('code128',t,{}))
for _ in range(150): cas.append(('code128',''.join(random.choice('0123456789012345ABab-/ ')for _ in range(random.randint(1,30))),{}))
for _ in range(60): cas.append(('ean13',''.join(random.choice('0123456789')for _ in range(12)),{}))
js="""const C=require('%s/dist/codes.js');const cas=JSON.parse(require('fs').readFileSync(0,'utf8'));
console.log(JSON.stringify(cas.map(([t,x,o])=>{try{const c=C.encodeurs[t](x,o);if(c.barres)return {b:c.barres.join(''),t:c.texte};const l=[];for(let y=0;y<c.m;y++){let s='';for(let q=0;q<c.n;q++)s+=c.noir(q,y)?1:0;l.push(s)}return {m:l,v:c.version,e:c.niveau}}catch(e){return {err:e.message}}})))""" % R
r=json.loads(subprocess.run(['node','-e',js],input=json.dumps(cas),capture_output=True,text=True,check=True).stdout)
ko=0
F={'qr':zxingcpp.BarcodeFormat.QRCode,'datamatrix':zxingcpp.BarcodeFormat.DataMatrix,'code128':zxingcpp.BarcodeFormat.Code128,'ean13':zxingcpp.BarcodeFormat.EAN13}
for (t,x,o),c in zip(cas,r):
    if 'err' in c: ko+=1; print('ERR',t,x[:30],c['err']); continue
    a=np.array([[int(k) for k in l] for l in (c['m'] if 'm' in c else [c['b']]*40)],dtype=np.uint8)
    e=3; a=np.kron(a,np.ones((e,e),np.uint8)); a=np.pad(a,12*e); img=((1-a)*255).astype(np.uint8)
    d=[z for z in zxingcpp.read_barcodes(img,formats=F[t]) ]
    att=x if t!='ean13' else c['t']
    lu=d[0] if d else None
    txt=lu and lu.text
    if t=='code128' and lu: txt=lu.bytes.decode('latin1')
    if t=='datamatrix' and lu and txt!=att: txt=lu.bytes.decode('latin1') if all(ord(q)<256 for q in att) else txt
    if txt!=att:
        ko+=1; print('KO',t,o,repr(att[:40]),len(att),'->',repr(txt)[:60])
print(len(cas),'codes relus par zxing-cpp,',ko,'faux')

sys.exit(ko>3)   # 3 refus attendus : trop longs pour le niveau H
