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
