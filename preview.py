from pathlib import Path
import base64,re
d=Path('dist')
s=(d/'index.html').read_text()
s=re.sub('<script [^>]+></script>','',s)
s=re.sub('<link rel="stylesheet"[^>]+>',lambda m:'<style>'+next(d.glob('assets/*.css')).read_text()+'</style>',s)
s=s.replace('</body>','<script type="module">'+next(d.glob('assets/*.js')).read_text().replace('</script','<\\/script')+'</script></body>')
s=s.replace('/icons/icon-192.png','data:image/png;base64,'+base64.b64encode((d/'icons/icon-192.png').read_bytes()).decode())
s=s.replace('/icons/mark.png','data:image/png;base64,'+base64.b64encode((d/'icons/mark.png').read_bytes()).decode())
Path('../Lexi.html').write_text(s)
