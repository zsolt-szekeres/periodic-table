"""Run before each commit: stamps every script tag in index.html with a hash of the file,
so that browsers never mix a new page with old scripts from their cache."""
import hashlib, pathlib, re
root = pathlib.Path(__file__).resolve().parent.parent
page = root / 'index.html'
tag = re.compile(r'<script src="([\w-]+\.js)(?:\?v=\w+)?">')
def stamp(m):
    h = hashlib.sha1((root / m[1]).read_bytes()).hexdigest()[:8]
    return f'<script src="{m[1]}?v={h}">'
# quantum.js loads orbitals.js itself, so that link is stamped first
quantum = root / 'quantum.js'
old = quantum.read_text(encoding='utf-8')
new = re.sub(r"orbitals\.js\?v=\w+", 'orbitals.js?v=' + hashlib.sha1((root / 'orbitals.js').read_bytes()).hexdigest()[:8], old)
if new != old:
    quantum.write_text(new, encoding='utf-8')
# reactions.js loads reactdata.js in the same way
react = root / 'reactions.js'
old = react.read_text(encoding='utf-8')
new = re.sub(r"reactdata\.js\?v=\w+", 'reactdata.js?v=' + hashlib.sha1((root / 'reactdata.js').read_bytes()).hexdigest()[:8], old)
if new != old:
    react.write_text(new, encoding='utf-8')
text = page.read_text(encoding='utf-8')
new = tag.sub(stamp, text)
if new != text:
    page.write_text(new, encoding='utf-8')
print(len(tag.findall(new)), 'scripts stamped')
