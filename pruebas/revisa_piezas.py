# Revisión visual automática: lista piezas 3D que no tocan la mesa ni otra pieza (requiere playwright y Chrome).
from playwright.sync_api import sync_playwright as P
import json
JS="""()=>{const X=THREE,out=[];const G=__esc.G;G.updateMatrixWorld(true);
const ms=[];G.traverse(o=>{if(o.isMesh&&!(o.material&&o.material.transparent&&o.material.opacity<.3)){const b=new X.Box3().setFromObject(o);if(!b.isEmpty())ms.push({o,b,id:o.userData.id||(o.parent&&o.parent.userData.id)||'?'})}});
for(const a of ms){if(a.b.min.y<0.02)continue;let best=9;for(const c of ms){if(c===a)continue;const o=c.b;if(o.min.y<a.b.min.y+.001&&o.max.x>a.b.min.x-.01&&o.min.x<a.b.max.x+.01&&o.max.z>a.b.min.z-.01&&o.min.z<a.b.max.z+.01){const gap=Math.max(0,a.b.min.y-o.max.y);if(gap<best)best=gap}}
 if(best>.025){const sz=a.b.getSize(new X.Vector3());out.push(a.id+' gap='+(best===9?'sinApoyo minY='+a.b.min.y.toFixed(2):best.toFixed(2))+' tam='+sz.x.toFixed(2)+'x'+sz.y.toFixed(2)+'x'+sz.z.toFixed(2)+' pos='+a.b.min.x.toFixed(1)+','+a.b.min.z.toFixed(1))}}
return [...new Set(out)]}"""
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader','--no-sandbox'])
    g=b.new_page(viewport={'width':1100,'height':800},locale='es-MX');g.on('pageerror',lambda e:print('ERR',e))
    g.goto('file://'+__import__('os').path.abspath('index.html')+'#armados');g.wait_for_timeout(3000)
    for m in g.evaluate("Object.keys(Fisica.MEDIOS)"):
        g.evaluate(f"__sim.carga('{m}')");g.wait_for_timeout(300)
        r=g.evaluate(JS)
        if r:print(m,r)
    for c in json.load(open('pruebas/vistas.json')):
        g.evaluate(f"__sim.abre('{c}')");g.wait_for_timeout(400);r=g.evaluate(JS);print('cat',c,r)
    b.close()
