"""Rules that the numbers have to obey among themselves, whatever source they come from (proposed by GPT Astra, January 2027)."""
import re
from collections import Counter

import pytest

from conftest import ROOT
from test_reactions import count


def block(file, name):
    """The lines of a data table written as window.NAME=`...`."""
    text = (ROOT / file).read_text(encoding='utf-8')
    i = text.index(f'window.{name}=`') + len(f'window.{name}=`')
    return text[i:text.index('`', i)].strip().split('\n')


@pytest.fixture
def elements(open_page):
    return open_page('').evaluate('TEST.E.map(e=>({...e}))')


def test_the_electrons_add_up(open_page):
    """Shells and configuration of every neutral atom hold as many electrons as its atomic number, and no subshell is overfull."""
    page = open_page('#iron&level=expert')
    shown = page.evaluate("""()=>TEST.E.map((e,i)=>{document.querySelector(`.tile[data-z="${i+1}"]`).click();const t=document.querySelector('#info'),
      dd=n=>{const d=[...t.querySelectorAll('dt')].find(d=>d.textContent.startsWith(n));return d?d.nextElementSibling.innerHTML:''};
      return[e.s,dd('Shells'),dd('Configuration')]})""")
    cores = {}
    for z, (s, shells, conf) in enumerate(shown, 1):
        assert sum(map(int, re.findall(r'\d+', re.sub(r'<.*', '', shells)))) == z, (s, shells)
        subs = [(l, int(n)) for l, n in re.findall(r'\d([spdf])<sup>(\d+)</sup>', conf)]
        core = re.search(r'\[(\w+)\]', re.sub(r'<[^>]+>', '', conf))
        assert sum(n for _, n in subs) + (cores[core[1]] if core else 0) == z, (s, conf)
        assert all(n <= {'s': 2, 'p': 6, 'd': 10, 'f': 14}[l] for l, n in subs), (s, conf)
        cores[s] = z
    assert len(cores) == 118


def test_atomic_weights_follow_from_the_isotopes(elements):
    """Share times real mass (from the binding energy, not the mass number), summed over the natural isotopes, gives the atomic weight."""
    hydrogen, neutron, mev = 1.00782503, 1.00866492, 931.494
    checked = 0
    for z, (iso, nuc) in enumerate(zip(block('isotopes.js', 'ISO'), block('nucdata.js', 'NUCD'), strict=True), 1):
        bind = {int(t.split(':')[0]): float(t.split(':')[1]) for t in nuc.split()}
        share = {int(t.split(':')[0]): float(t.split('%')[1]) for t in iso.split() if '%' in t}
        assert {int(t.split(':')[0]) for t in iso.split()} == set(bind) and min(bind) >= z
        e = elements[z - 1]
        if not share or e['mass'].startswith('['):
            continue
        mean = sum(f * (z * hydrogen + (a - z) * neutron - bind[a] * a / mev) for a, f in share.items()) / sum(share.values())
        # lithium, boron and sulfur vary so much in nature that their shares are the middle of a wide range
        assert abs(mean - float(e['mass'])) < (.03 if e['s'] in ('Li', 'B', 'S') else 1e-4 * mean), (e['s'], mean, e['mass'])
        checked += 1
    assert checked > 80


def test_spins_fit_the_number_of_nucleons():
    for z, line in enumerate(block('nucdata.js', 'NUCD'), 1):
        for a, _, *spin in (t.split(':') for t in line.split()):
            if spin and spin[0]:
                assert ('/2' in spin[0]) == (int(a) % 2 == 1), (z, a, spin)
                assert int(a) % 2 or z % 2 or spin[0] == '0', (z, a, spin)


def side(text):
    """Atoms and charge of one side of an electrode reaction, written with raised and lowered digits."""
    plain, total = str.maketrans('⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻₀₁₂₃₄₅₆₇₈₉', '0123456789+-0123456789'), Counter()
    for term in text.strip().split(' + '):
        n, f = re.match(r'(\d*)\s*(.+)$', term.strip()).groups()
        n = int(n or 1)
        if f == 'e⁻':
            total['q'] -= n
            continue
        atoms, q = count(re.sub(r'([⁰¹²³⁴⁵⁶⁷⁸⁹]*[⁺⁻])$', r'^\1', f).translate(plain))
        for k, v in atoms.items():
            total[k] += v * n
        total['q'] += q * n
    return {k: v for k, v in total.items() if v}


def test_every_electrode_reaction_balances(elements):
    couples = [(e['s'], c) for e in elements for c in [e['couple'], *(m[0] for m in e['more'])] if c and '→' in c]
    assert len(couples) > 100
    for s, c in couples:
        left, right = c.split('→')
        assert side(left) == side(right), (s, c)


def test_example_compounds_have_the_oxidation_state_they_stand_for():
    """Where the partners leave no doubt, the charges add up; peroxides, hydrides and dioxygenyl are named."""
    usual = {'H': 1, 'O': -2, 'F': -1, 'Cl': -1, 'Br': -1, 'I': -1, 'Li': 1, 'Na': 1, 'K': 1, 'Rb': 1, 'Cs': 1, 'Mg': 2, 'Ca': 2, 'Sr': 2, 'Ba': 2, 'Al': 3}
    special = {'K3[Cr(O2)4]', 'O2[PtF6]', 'UH3'}
    text = (ROOT / 'compounds.js').read_text(encoding='utf-8')
    text = text[text.index('OXEX={'):]
    checked = 0
    for s, states in re.findall(r"(\w+):'([^']*)'", text[:text.index('};')]):
        for group in states.split(';'):
            ox, *formulas = group.split()
            for f in formulas:
                if re.search(r'\^\+\w', f) or f in special:  # an alkalide: cation and anion of one metal
                    continue
                atoms, q = count(f)
                assert s in atoms, (s, f)
                rest = [k for k in atoms if k != s]
                if all(k in usual for k in rest):
                    assert q - sum(usual[k] * atoms[k] for k in rest) == int(ox) * atoms[s], (s, ox, f)
                    checked += 1
    assert checked > 300


def test_melting_comes_before_boiling(elements):
    same = {e['s'] for e in elements if e['mp'] and e['bp'] and e['mp'] >= e['bp']}
    assert same == {'C', 'As'}  # these two sublime at 1 atm


NUMBERS = """()=>{
  const nums=(s,hu)=>{s=s.replace(/<sup>/g,'^').replace(/<[^>]+>/g,'').replace(/\\[[\\d,]+\\]/g,' ').replace(/\\{\\d\\}/g,' ');
    s=hu?s.replace(/(\\d)[ \\u00a0\\u202f](?=\\d{3}(\\D|$))/g,'$1').replace(/(\\d),(?=\\d)/g,'$1.'):s.replace(/(\\d)[, \\u00a0\\u202f](?=\\d{3}(\\D|$))/g,'$1');
    return(s.match(/\\d+(\\.\\d+)?/g)||[]).map(Number).filter(x=>x>12||x%1).sort((a,b)=>a-b).join(' ')};
  const o=[],go=(k,a,b)=>{const x=nums(a,0),y=nums(b,1);if(x!==y)o.push([k,x,y])};let n=0;
  TOURS.forEach(t=>t.steps.forEach((s,i)=>{n++;go(t.id+' '+(i+1),s.en,s.hu)}));
  Object.entries(HU_UI).forEach(([k,v])=>{n++;go(k,k,v)});
  const S=x=>Object.fromEntries(x.split('\\n').map(l=>[l.split('|')[0],l])),e=S(STORY_EN),h=S(STORY_HU);
  Object.keys(e).forEach(k=>{n++;go('story '+k,e[k],h[k]||'')});
  for(const D of[BIO,ECON])for(const k in D.en){n++;go('note '+k,D.en[k],D.hu[k]||'')}
  Object.keys(REACT).forEach(s=>REACT[s].rows.forEach(r=>{n++;go(s+' '+r.k,r.ten,r.thu)}));
  return[n,o]}"""


def test_both_languages_give_the_same_numbers(open_page):
    """Numbers above 12 and decimals, in tours, interface, stories, notes and reactions. Smaller ones are often written as words."""
    page = open_page('')
    for name, file in (('STORY_EN', 'stories-en.js'), ('STORY_HU', 'stories-hu.js'), ('BIO', 'biology.js'), ('ECON', 'economy.js'), ('REACT', 'reactdata.js')):
        if not page.evaluate(f'!!window.{name}'):
            page.add_script_tag(path=str(ROOT / file))
    n, differ = page.evaluate(NUMBERS)
    assert n > 4000
    # the same numbers, written differently in the two languages
    known = {'acids 2': '100 000 in words in Hungarian', 'uncertain 1': 'ITS-90 named in Hungarian only', 'story Pu': '1941 against 41'}
    left = [d for d in differ if d[0] not in known and not d[0].startswith('The panels of 14 elements')]
    assert not left, left


def test_branches_of_a_decay_never_exceed_the_whole():
    """Two branches of one isotope: a tiny second one is left out, not rounded up to 1%."""
    both = 0
    for z, line in enumerate(block('isotopes.js', 'ISO'), 1):
        for t in line.split():
            m = re.match(r'\d+:[\d.e+-]*[a-z]([\d.]+)[a-z]([\d.]+)', t)
            if m:
                both += 1
                assert float(m[1]) + float(m[2]) <= 100.01, (z, t)
    assert both > 180


def test_coordination_numbers_follow_from_the_cells(open_page):
    """Boron: five neighbours in the cage and one or two outside, counted in the cell that is drawn."""
    import itertools
    import math
    b = open_page('').evaluate('CELLS.B')
    p = [[v / 100 for v in map(int, b['p'].split()[i:i + 3])] for i in range(0, 36, 3)]
    cell = b['V']
    near = [sum(.1 < math.dist(a, [q[j] + sum(n[m] * cell[m][j] for m in range(3)) for j in range(3)]) < 2.1
                for q in p for n in itertools.product((-1, 0, 1), repeat=3)) for a in p]
    assert sorted(near) == [6] * 6 + [7] * 6


def test_a_forbidden_level_is_not_called_allowed(open_page):
    """The rule for light belongs to the level whose energy is shown: 0 to 0 never, and J changes by at most 1."""
    page = open_page('#mercury&view=ie&level=expert')
    f = lambda j: int(j.split('/')[0]) / 2 if '/' in j else float(j)
    data = page.evaluate('QDATA.L')
    for s in ('Hg', 'Ne', 'Pb', 'C', 'He', 'Cu', 'Na'):
        page.evaluate('s=>document.querySelector(`.tile[data-z="${TEST.E.find(e=>e.s===s).z}"]`).click()', s)
        page.evaluate("[...document.querySelectorAll('#quantum button,section.quantum button')].find(b=>b.textContent.includes('Excited')).click()")
        j0 = f(data[s][0][2][0][0])
        for i in range(1, len(data[s])):
            page.select_option('#qls', str(i))
            j = f(data[s][i][2][0][0])
            verdict = page.inner_text('.qk')
            if abs(j - j0) > 1 or j + j0 == 0:
                assert verdict == 'forbidden', (s, i, verdict)
    page.evaluate("document.querySelector('.tile[data-z=\"80\"]').click()")
    page.select_option('#qls', '1')
    text = page.inner_text('section.quantum')
    assert 'never from 0 to 0' in text and 'J = 1, at 4.886 eV, can be reached by light, but only weakly' in text


def test_lead_has_its_term_symbol_and_single_charged_ions_keep_their_electrons(open_page):
    page = open_page('#lead&view=ie&level=expert')
    text = page.text_content('section.quantum')
    assert 'No term symbol' not in text and 'its own j = 1/2' in text
    page = open_page('#iron&view=spin&level=expert&charge=1')
    page.click('#cfweak')
    boxes = page.get_attribute('.qb[aria-label^="e_g"]', 'aria-label')
    assert sum(map(int, re.findall(r'(?<= )\d', boxes))) == 26 - 1 - 18, boxes
    assert 'raise the 4s orbital' in page.text_content('#info')


def test_carbon_twelve_weighs_twelve(open_page):
    """The sentence on real isotope masses never says that carbon is bound less tightly than carbon-12."""
    text = open_page('#carbon&view=iso&level=higher').text_content('#iso')
    assert 'one atom of carbon-12 weighs exactly 12 of them' in text and 'less tightly' not in text
    assert 'less tightly' in open_page('#boron&view=iso&level=higher').text_content('#iso')


def test_a_second_form_ends_where_it_turns_into_the_first(open_page):
    """Appearance: diamond, amorphous boron, red selenium and yellow arsenic are gone well below the melting point."""
    page = open_page('#view=look&level=core')
    tip = "([z,t])=>{const s=document.getElementById('t');s.value=t;s.dispatchEvent(new Event('input',{bubbles:true}));return document.querySelector(`.tile[data-z='${z}']`).style.background+document.querySelector(`.tile[data-z='${z}']`).getAttribute('style')}"
    for z, below, above in ((6, 1400, 1550), (5, 1200, 1350), (34, 300, 400), (33, 200, 298)):
        assert page.evaluate(tip, [z, below]).count('gradient') > page.evaluate(tip, [z, above]).count('gradient'), z


def test_estimated_triple_points_are_marked(open_page):
    """Ten metals are still solid where their equation ends: the slope changes by the heat of melting, and the dot is hollow."""
    page = open_page('#tungsten&view=state&level=expert')
    page.wait_for_selector('#phs')
    assert page.locator('#phs circle[fill="#fff"][r="4"]').count() == 1
    assert 'only an estimate' in page.text_content('#info')
    page = open_page('#copper&view=state&level=expert')
    page.wait_for_selector('#phs')
    assert page.locator('#phs circle[fill="#fff"][r="4"]').count() == 0


def test_statements_corrected_after_the_second_round_of_neon(open_page):
    text = open_page('#cadmium&view=haz&level=core').text_content('#info')
    assert 'H361fd' in text and 'unborn child' in text
    assert 'superconductors' in open_page('#view=mag&level=higher').inner_text('main')
    assert '5H' in open_page('#copper&level=starter').text_content('#info')


def test_melting_and_boiling_points_agree_with_the_phase_diagrams(open_page):
    """The State view and the phase diagram may not show two different phases over more than a tenth of a kelvin."""
    import json
    import math
    page = open_page('')
    data = {e['s']: e for e in page.evaluate('TEST.E.map(e=>({...e}))')}
    text = (ROOT / 'phases.js').read_text(encoding='utf-8')
    for s in ('H', 'N', 'O', 'F', 'Ne', 'Cl', 'Ar', 'Kr', 'Xe', 'Hg'):
        row = re.search(r'"%s":\{"t":(\[[^]]*\]).*?"lv":(\[\[.*?\]\])' % s, text)
        t, lv = json.loads(row[1])[0], json.loads(row[2])
        a, b = next((a, b) for a, b in zip(lv, lv[1:]) if a[1] <= 101325 <= b[1])
        f = (math.log(101325) - math.log(a[1])) / (math.log(b[1]) - math.log(a[1]))
        boil = 1 / (1 / a[0] + f * (1 / b[0] - 1 / a[0]))
        assert abs(data[s]['mp'] - t) < .1, (s, data[s]['mp'], t)
        assert abs(data[s]['bp'] - boil) < .1, (s, data[s]['bp'], boil)


def test_statements_corrected_after_the_third_round_of_neon(open_page):
    """Two groups of neighbours, ions past a closed shell, oxides that are not ions, formal charges."""
    for el, want in (('zinc', '6 × 267 pm + 6 × 291 pm'), ('cadmium', '6 × 298 pm + 6 × 329 pm'), ('indium', '4 × 325 pm + 8 × 338 pm'), ('magnesium', '12 × 320 pm')):
        assert want in open_page(f'#{el}&view=lat&level=higher').text_content('section.lattice')
    for el, q, bad in (('sodium', 3, True), ('lithium', 3, True), ('helium', -2, True), ('fluorine', -2, True), ('oxygen', -3, True), ('aluminium', 2, False), ('hydrogen', 1, False), ('iron', 1, False), ('chlorine', 1, False)):
        text = open_page(f'#{el}&view=spin&level=higher&charge={q}').inner_text('.qi')
        assert ('not a stable ion' in text) == bad, (el, q, text)
    for el, want in (('technetium', 'its oxide, TcO₂'), ('osmium', 'its oxide, OsO₄'), ('germanium', 'simple ion of the element, Ge²⁺'), ('copper', 'its ions are mild')):
        assert want in open_page(f'#{el}&view=redox&level=expert').inner_text('#info')
    for el, n in (('sulfur', 2), ('chromium', 2), ('manganese', 1), ('iron', 0)):
        assert open_page(f'#{el}&view=rad&level=expert').inner_text('#info').count('formal value') == n, el
