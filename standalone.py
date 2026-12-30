from pathlib import Path
import base64,json,mimetypes
def data(path):
 return 'data:'+mimetypes.guess_type(path)[0]+';base64,'+base64.b64encode(Path(path).read_bytes()).decode()
css=Path('arte.css').read_text().replace('assets/manrope.woff2',data('assets/manrope.woff2'))
js=Path('orbita.js').read_text()
for path in ['assets/elevacion.jpg','assets/2k_saturn_ring_alpha.png']:
 js=js.replace(path,data(path))
maps=[data('assets/2k_'+w+'.jpg') for w in ['moon','mars','jupiter','saturn']]
html=Path('index.html').read_text().replace('<link rel="stylesheet" href="arte.css">','<style>'+css+'</style>').replace('<script src="orbita.js"></script>','<script>window.worldMaps='+json.dumps(maps)+';'+js+'</script>')
Path('../Orbita.html').write_text(html+'\n<!--\n'+Path('LICENSE-three.txt').read_text()+Path('LICENSE-manrope.txt').read_text()+'-->')
