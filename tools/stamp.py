"""Run before each commit: stamps every script tag in index.html with a hash of the file,
so that browsers never mix a new page with old scripts from their cache."""
import hashlib, pathlib, re
root = pathlib.Path(__file__).resolve().parent.parent
page = root / 'index.html'
tag = re.compile(r'<script src="([\w-]+\.js)(?:\?v=\w+)?">')
def stamp(m):
    h = hashlib.sha1((root / m[1]).read_bytes()).hexdigest()[:8]
    return f'<script src="{m[1]}?v={h}">'
text = page.read_text(encoding='utf-8')
new = tag.sub(stamp, text)
if new != text:
    page.write_text(new, encoding='utf-8')
print(len(tag.findall(new)), 'scripts stamped')
