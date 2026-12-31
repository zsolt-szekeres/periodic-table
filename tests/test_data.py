"""The numbers on the page are the ones listed with their sources in sources.csv."""
import csv
import re

import pytest

from conftest import ROOT

FIELD = {
    'relative atomic mass': 'mass', 'electronegativity': 'en', 'electronegativity (Allred-Rochow)': 'enAR', 'electronegativity (Allen)': 'enAL',
    'electronegativity (Rahm-Zeng-Hoffmann)': 'enRA', 'electronegativity (Tantardini-Oganov)': 'enTO', 'melting point': 'mp', 'boiling point': 'bp', 'density': 'd',
    'first ionisation energy': 'ie', 'covalent radius': 'rad', 'metallic radius': 'met', 'van der Waals radius': 'vdw',
    'atomic volume': 'vol', 'atomic volume from the crystal': 'xvol', 'crustal abundance': 'crust', 'electron affinity': 'eaT', 'year of discovery': 'yr',
    'standard reduction potential': 'E0', 'specific heat': 'cp', 'electrical resistivity': 'rho',
}


@pytest.fixture(scope='module')
def rows():
    with open(ROOT / 'sources.csv', encoding='utf-8', newline='') as f:
        return list(csv.DictReader(f))


def number(x):
    return None if x in (None, '') else float(re.sub(r'[\[\]~<]', '', str(x)))


def test_values_match_source_table(open_page, rows):
    data = open_page().evaluate('TEST.E.map(e=>({...e}))')
    wrong = []
    for prop, field in FIELD.items():
        listed = {}
        for r in rows:
            if r['property'] == prop:
                listed.setdefault(int(r['Z']), number(r['value']))  # further redox couples follow the main one
        for e in data:
            shown, source = number(e[field]), listed.get(e['z'])
            if shown is None and source is None:
                continue
            if shown is None or source is None or abs(shown - source) > max(0.006, 1e-3 * abs(source)):
                wrong.append((e['s'], prop, shown, source))
    assert not wrong, wrong[:20]


def test_ionic_radii_match_source_table(open_page, rows):
    shown = open_page().evaluate('TEST.E.flatMap(e=>TEST.IONS(e).map(([q,r])=>[e.z,q,r]))')
    listed = {(int(r['Z']), int(r['property'].split()[-1])): float(r['value']) for r in rows if r['property'].startswith('ionic radius')}
    assert {(z, q): r for z, q, r in shown} == listed


def test_panel_and_isotope_card_agree(open_page):
    """Half-life and bracketed mass number come from one table everywhere."""
    page = open_page('#technetium&view=iso&level=advanced')
    wrong = page.evaluate('''()=>{const o=[];for(const e of TEST.E.filter(e=>String(e.mass)[0]==='[')){
      document.querySelector(`.tile[data-z="${e.z}"]`).click();const i=document.getElementById('info');
      const hl=s=>[...i.querySelectorAll(s+' dt')].find(x=>x.textContent==='Half-life').nextElementSibling.textContent;
      if(hl('.props')!==hl('.ic')||e.mass!==`[${i.querySelector('.in sup').textContent}]`)o.push(e.s)}return o}''')
    assert not wrong


def test_state_follows_melting_and_boiling_point(open_page):
    states = open_page().evaluate('Object.fromEntries(TEST.E.map(e=>[e.s,TEST.state(e,298)]))')
    assert {s for s, v in states.items() if v == 'liquid'} == {'Br', 'Hg'}
    assert {s for s, v in states.items() if v == 'gas'} == {'H', 'He', 'N', 'O', 'F', 'Ne', 'Cl', 'Ar', 'Kr', 'Xe', 'Rn'}


def test_natural_mix(open_page):
    """The shares of an element's natural isotopes add up to 100%, and each has its bar."""
    page = open_page('#tin&view=iso&level=advanced')
    wrong = page.evaluate("""()=>{const o=[];window.ISO.split('\\n').forEach((l,k)=>{
      const n=l.split(' ').filter(t=>t.includes('%')).map(t=>+t.split('%')[1]);document.querySelector(`.tile[data-z="${k+1}"]`).click();
      const bars=document.querySelectorAll('#iso .mix g').length,sum=n.reduce((a,b)=>a+b,0);
      if(n.length&&Math.abs(sum-100)>.15||bars!==(n.length>1?n.length:0)||!document.querySelector('#iso h4'))o.push([k+1,sum,bars])});return o}""")
    assert not wrong


def test_a_bar_of_the_natural_mix_opens_its_isotope(open_page):
    page = open_page('#chlorine&view=iso&level=advanced')
    page.click('#iso .mix g[data-ia="37"]')
    assert 'Chlorine-37' in page.inner_text('#iso .ic')
    assert page.get_attribute('#iso .mix g[data-ia="37"]', 'class') == 'on'


def test_thermal_conductivity_matches_source_table(open_page, rows):
    """Value and kind (measured, estimated, rough) of every element, and nothing for the ones never seen in bulk."""
    shown = {e['z']: (e['tc'], e['tcF']) for e in open_page().evaluate('TEST.E.map(e=>({...e}))') if e['tc'] is not None}
    kind = {'': '', 'estimated or extrapolated': '~', 'rough estimate (about ±50%)': '!'}
    listed = {int(r['Z']): (float(r['value']), kind[r['status']]) for r in rows if r['property'] == 'thermal conductivity'}
    assert shown == listed and len(listed) == 96
    assert {85, 87, 99, 118}.isdisjoint(shown)
    # averages over the directions of the crystal: c axis once, across it twice; gallium has three different axes
    for z, k in {6: (165, 119, 119), 31: (40.6, 88.3, 15.9), 34: (4.52, 1.30, 1.30), 52: (3.37, 1.96, 1.96)}.items():
        assert shown[z][0] == pytest.approx(sum(k) / 3, rel=0.003)


def test_visible_spectra_hold_the_main_lines(open_page):
    # NIST Handbook of Basic Atomic Spectroscopic Data: persistent lines of the neutral atoms, in nm, 380 to 780
    main = {'H': [656.3, 486.1, 434.0], 'He': [587.6, 667.8, 447.1], 'Li': [670.8, 610.4, 460.3], 'Na': [589.0, 589.6, 568.8, 616.1], 'K': [766.5, 769.9, 404.4],
            'Rb': [780.0, 420.2, 421.6], 'Cs': [455.5, 459.3, 697.3], 'Mg': [518.4, 517.3, 516.7], 'Ca': [422.7, 443.5, 616.2, 643.9], 'Sr': [460.7, 640.8, 707.0],
            'Ba': [553.5, 649.9, 706.0], 'Cr': [425.4, 427.5, 429.0, 520.8], 'Mn': [403.1, 403.3], 'Fe': [382.0, 386.0, 438.4], 'Zn': [481.1, 472.2, 468.0, 636.2],
            'In': [451.1, 410.2], 'Tl': [535.0], 'Pb': [405.8], 'Hg': [404.7, 435.8, 546.1], 'O': [777.2, 615.8], 'Ga': [417.2, 403.3], 'Al': [396.2, 394.4], 'Ti': [399.9, 430.6, 498.2], 'V': [437.9, 411.2], 'Y': [410.2, 407.7], 'Zr': [386.4, 389.0, 468.8],
            'Be': [457.3], 'C': [538.0, 601.3], 'N': [746.8, 744.2, 742.4], 'F': [685.6, 703.7, 775.5], 'Si': [390.6, 728.9], 'P': [619.9], 'S': [469.4, 675.7], 'Cl': [754.7, 725.7], 'Sn': [380.1, 452.5], 'Ne': [640.2, 585.2], 'Ar': [763.5, 696.5]}
    S = open_page().evaluate('window.QDATA.S')
    for s, lines in main.items():
        for w in lines:
            assert any(abs(w - x) < 0.25 for x, _ in S[s]), (s, w)
    for s, L in S.items():
        assert all(380 <= w <= 780.1 and 0 < a <= 1 for w, a in L), s
    # the strongest visible line of these is the one people know
    assert {s: round(max(S[s], key=lambda x: x[1])[0]) for s in ('H', 'Li', 'Na', 'In', 'Tl')} == {'H': 656, 'Li': 671, 'Na': 589, 'In': 451, 'Tl': 535}


def test_electron_affinities_below_zero_and_limits(open_page):
    """An atom without a stable negative ion shows no number, a limit shows as a limit, and neither spoils hardness."""
    page = open_page('#view=ea&level=higher', 'hu')
    tile = lambda s: page.evaluate("s=>[...document.querySelectorAll('#pt .tile')].find(t=>t.querySelector('.s')?.textContent===s).querySelector('.v').textContent", s)
    assert [tile(s) for s in ('N', 'Be', 'Zn', 'Ho', 'Yb', 'Tm', 'Cl')] == ['< 0', '< 0', '< 0', '< 0,5', '< 0,5', '3', '349']
    E = {e['s']: e for e in page.evaluate('TEST.E.map(e=>({s:e.s,ea:e.ea,est:e.eaEst,en:e.enM,ie:e.ie,mp:e.mp,bp:e.bp}))')}
    assert {s for s, e in E.items() if e['ea'] is not None and e['ea'] < 0} == set('He Be N Ne Mg Ar Mn Zn Kr Cd Xe Hg Rn Fm No'.split())
    assert abs(E['Be']['en'] - E['Be']['ie'] / 2 / 96.48533) < 1e-9 and not E['Be']['est'] and E['No']['est']
    assert all(e['bp'] is None or e['mp'] is None or e['bp'] > e['mp'] or s in 'As C' for s, e in E.items())


def test_oxidation_states_match_the_source_table(open_page, rows):
    """Every state shown stands in sources.csv, common or less common, and only seven still wait for a source."""
    page = open_page('')
    shown = {(s, v, k) for s, v, k in page.evaluate("TEST.E.flatMap(e=>[...new Set([...e.oxC,...e.oxA])].filter(v=>v).map(v=>[e.s,v,e.oxC.includes(v)?'common':'less common']))")}
    listed = [r for r in rows if r['property'].startswith('oxidation state ')]
    assert {(r['symbol'], int(r['property'].split()[-1]), r['value']) for r in listed} == shown
    assert all(r['source'] or r['status'] == 'no source yet' for r in listed) and not any('ikipedia' in r['source'] for r in listed)
    assert sorted(r['symbol'] for r in listed if not r['source']) == ['Al', 'At', 'At', 'Br', 'Cl', 'Cn', 'Fe']
