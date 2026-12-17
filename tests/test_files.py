"""Checks that need no browser."""
import csv
import hashlib
import re

from conftest import ROOT


def test_script_stamps_are_current():
    """Forgotten tools/stamp.py would let browsers mix new and cached files."""
    page = (ROOT / 'index.html').read_text(encoding='utf-8')
    tags = re.findall(r'<script src="([\w-]+\.js)(?:\?v=(\w+))?">', page)
    assert len(tags) > 15
    stale = [n for n, v in tags if v != hashlib.sha1((ROOT / n).read_bytes()).hexdigest()[:8]]
    assert not stale, f'run python3 tools/stamp.py ({stale})'


def test_every_photo_file_exists():
    text = (ROOT / 'photos.js').read_text(encoding='utf-8')
    names = set(re.findall(r'img/[\w./-]+\.(?:jpg|jpeg|png|webp)', text))
    missing = [n for n in names if not (ROOT / n).exists()]
    assert not missing


def test_source_table_is_well_formed():
    with open(ROOT / 'sources.csv', encoding='utf-8', newline='') as f:
        rows = list(csv.DictReader(f))
    assert len(rows) > 1500
    assert list(rows[0]) == ['Z', 'symbol', 'property', 'value', 'unit', 'status', 'source', 'note']
    assert all(r['value'] and r['symbol'] and 1 <= int(r['Z']) <= 118 for r in rows)
    keys = [(r['Z'], r['property'], r['note'] if r['property'] == 'standard reduction potential' else '') for r in rows]
    assert len(set(keys)) == len(keys), 'the same property is listed twice for an element'


def test_orbitals_stamp_is_current():
    """quantum.js loads orbitals.js on demand, with the same kind of stamp."""
    stamp = re.search(r"orbitals\.js\?v=(\w+)", (ROOT / 'quantum.js').read_text(encoding='utf-8'))[1]
    assert stamp == hashlib.sha1((ROOT / 'orbitals.js').read_bytes()).hexdigest()[:8], 'run python3 tools/stamp.py'


def test_one_spelling_of_sulfur():
    names = [p.name for p in ROOT.glob('*.js') if re.search('sulph', p.read_text(encoding='utf-8'), re.I)]
    assert not names
