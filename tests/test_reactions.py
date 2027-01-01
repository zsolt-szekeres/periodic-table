"""The views Typical reactions and Preparation: the data are sound, load only when needed, and the views, links and jumps work."""
import json
import re
from collections import Counter

import pytest

from conftest import ROOT

TEXT = (ROOT / 'reactdata.js').read_text(encoding='utf-8')
DATA = json.loads(TEXT[TEXT.index('window.REACT=') + 13:].rstrip().rstrip(';'))
ROWS = [(s, r) for s, v in DATA.items() for r in v['rows']]


def count(formula):
    """Atoms and charge of one formula, such as Ca(OH)2 or MnO4^-."""
    body, _, charge = formula.partition('^')
    stack = [Counter()]
    for el, n, op, cl, m in re.findall(r'([A-Z][a-z]?)(\d*)|([(\[])|([)\]])(\d*)', body):
        if el:
            stack[-1][el] += int(n or 1)
        elif op:
            stack.append(Counter())
        elif cl:
            top = stack.pop()
            for k, v in top.items():
                stack[-1][k] += v * int(m or 1)
    q = (int(charge[:-1] or 1) * (1 if charge[-1] == '+' else -1)) if charge else 0
    return stack[0], q


def side(text):
    total = Counter()
    for term in re.split(r' \+ ', text):
        n, f = re.match(r'(\d*)\s*(.+)$', term.strip()).groups()
        n = int(n or 1)
        if f in ('e^-', 'e-'):
            total['q'] -= n
            continue
        atoms, q = count(f)
        for k, v in atoms.items():
            total[k] += v * n
        total['q'] += q * n
    return {k: v for k, v in total.items() if v}


def test_every_equation_balances():
    eqs = {r['eq'] for _, r in ROWS if r.get('eq')}
    assert len(eqs) > 350
    for eq in eqs:
        left, right = re.split(r' (?:→|⇌) ', eq)
        assert side(left) == side(right), eq


def test_every_row_is_complete():
    assert len(DATA) == 118 and len(ROWS) == 685
    for s, r in ROWS:
        assert r['ten'] and r['thu'] and r['src'], (s, r['k'])
        assert all(0 <= i < len(DATA[s]['src']) for i in r['src'])
        assert ('kind' in r) == (r['k'] == 'make')
        assert r['k'] not in ('w', 'a', 'd', 'nitric', 'ncon', 'scold', 'shot') or r['st'] in 'vrsempxtn', (s, r['k'])
        assert not {o for o in r.get('o', []) if o not in DATA}, (s, r['k'])
    for s, v in DATA.items():
        if v['lv'] > 2:
            continue
        assert {'w', 'a', 'd', 'make'} <= {r['k'] for r in v['rows']}, s
        assert all(u.startswith('https://') for u in v['src'])


def opened(open_page, address, lang='en', width=1440):
    page = open_page(address, lang, width=width)
    page.wait_for_selector('.rxs li')
    return page


def test_the_data_load_only_when_a_view_needs_them(open_page):
    page = open_page('#copper')
    assert not page.evaluate("!!window.REACT||!!document.querySelector('script[src^=reactdata]')")
    page.evaluate("document.querySelector('#modes [data-m=rx]').click()")
    page.wait_for_selector('.rxs li')
    assert page.evaluate("Object.keys(window.REACT).length") == 118


@pytest.mark.parametrize('lang', ['en', 'hu'])
@pytest.mark.parametrize('level,shown', [('starter', 18), ('core', 37), ('higher', 81), ('expert', 83)])
def test_tiles_and_legend_agree(open_page, lang, level, shown):
    page = opened(open_page, f'#copper&view=rx&level={level}', lang)
    for medium in 'wad':
        page.click(f'[data-rm={medium}]')
        chips = [int(re.search(r'\d+$', t).group()) for t in page.locator('[data-rk]').all_inner_texts()]
        assert sum(chips) == page.locator('#pt .tile:not(.dim)').count() and len(chips) <= 7
        assert sum(chips) == shown - (level == 'expert' and medium != 'w')
        assert page.locator('.rxs li').first.get_attribute('class') == 'now'
    page.evaluate("document.querySelector('#modes [data-m=make]').click()")
    assert 18 <= page.locator('#pt .tile:not(.dim)').count() <= 45


@pytest.mark.parametrize('lang', ['en', 'hu'])
def test_the_oxidising_acids_come_at_the_core_level(open_page, lang):
    page = opened(open_page, '#copper&view=rx&in=nitric-conc', lang)
    assert page.locator('#key .seg').count() == 1 and page.get_attribute('[data-rm=w]', 'aria-pressed') == 'true'
    page = opened(open_page, '#copper&view=rx&in=nitric-conc&level=core', lang)
    assert page.get_attribute('[data-rm=ncon] >> nth=-1', 'aria-pressed') == 'true'
    assert 'NO₂' in page.inner_text('.rxs li.now')
    page.click('#key .seg >> nth=0 >> [data-rm=scold]')
    page.click('[data-rm=shot]')
    assert 'SO₂' in page.inner_text('.rxs li.now')
    page.wait_for_function("location.hash.includes('in=sulfuric-hot')")
    page.click('#level [data-lv="1"]')
    assert page.get_attribute('[data-rm=w]', 'aria-pressed') == 'true'


@pytest.mark.parametrize('lang', ['en', 'hu'])
def test_every_element_has_something_to_say(open_page, lang):
    page = opened(open_page, '#oganesson&view=rx&level=expert', lang)
    empty = page.evaluate("""()=>{const no=[];for(let z=1;z<=118;z++){document.querySelector(`#pt .tile[data-z="${z}"]`).click();
      if(!document.querySelector('.rxs li p')||document.querySelector('.rxs').textContent.includes('undefined'))no.push(z)}return no}""")
    assert not empty


def test_medium_and_filter_live_in_the_link(open_page):
    page = opened(open_page, '#zinc&view=rx&in=acid&group=r&level=core')
    assert page.get_attribute('[data-rm=d]', 'aria-pressed') == 'true' and page.get_attribute('[data-rk=r]', 'aria-pressed') == 'true'
    assert 0 < page.locator('#pt .tile:not(.dim)').count() < 37
    page.click('[data-rm=a]')
    page.wait_for_function("location.hash.includes('in=air')&&!location.hash.includes('group')")
    page.click('#home')
    page.wait_for_function("!location.hash.includes('in=')")
    page.evaluate("document.querySelector('#modes [data-m=rx]').click()")
    assert page.get_attribute('[data-rm=w]', 'aria-pressed') == 'true'


def test_the_same_reaction_opens_at_the_other_element(open_page):
    page = opened(open_page, '#iron&view=make&level=core')
    page.click('[data-rj=Al]')
    assert page.inner_text('#info h2') == 'Aluminium'
    page.wait_for_function("location.hash.includes('view=rx')")
    assert 'Fe₂O₃' in page.inner_text('.rl li.hit') and page.is_visible('.rl li.hit')


def test_an_element_without_an_example_says_so(open_page):
    page = open_page('#helium&view=rx')
    page.wait_for_function('window.REACT')
    assert 'Go up a level' in page.inner_text('.rxs')
    page = open_page('#scandium&view=make&level=expert')
    page.wait_for_function('window.REACT')
    assert 'no example for this element yet' in page.inner_text('.rxs')


def test_the_reactions_fit_a_phone(open_page):
    page = opened(open_page, '#zinc&view=rx&level=core', 'hu', 390)
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
    page.click('.rxs summary')
    assert page.locator('.rxs details li').first.is_visible()


def test_the_safety_note_and_the_source_link(open_page):
    page = opened(open_page, '#sodium&view=rx', 'hu')
    assert 'Otthon ne próbáld ki' in page.inner_text('#key') + page.inner_text('#key2')
    page.click('#srcb')
    assert 'Tipikus reakciók' in page.evaluate('document.activeElement.textContent')


@pytest.mark.parametrize('lang', ['en', 'hu'])
def test_two_elements_can_be_compared(open_page, lang):
    page = opened(open_page, '#zinc&view=rx&in=acid', lang)
    page.click('.rvb button')
    assert page.input_value('#rxw') == 'Cu'
    page.wait_for_function("location.hash.includes('with=copper')")
    names = page.locator('.rc.now b').all_inner_texts()
    assert names == (['Zinc', 'Copper'] if lang == 'en' else ['Cink', 'Réz'])
    assert page.locator('.rc').count() == 3 and 'undefined' not in page.inner_text('.rxs')
    page.select_option('#rxw', 'Fe')
    page.wait_for_function("location.hash.includes('with=iron')")
    page.click('[data-rw=""]')
    page.wait_for_function("!location.hash.includes('with=')")
    assert page.locator('.rl li').count() >= 3


def test_a_comparison_opens_from_its_link_and_swaps(open_page):
    page = open_page('#sodium&view=rx&with=potassium&level=core')
    page.wait_for_selector('.rc')
    assert page.locator('.rc.now b').all_inner_texts() == ['Sodium', 'Potassium']
    page.click('#pt .tile[data-z="19"]')
    assert page.locator('.rc.now b').all_inner_texts() == ['Potassium', 'Sodium']
    page.click('[data-rm=nitric]')
    assert 'no data' in page.inner_text('.rc.now')


def test_the_comparison_works_for_every_element(open_page):
    page = open_page('#hydrogen&view=rx&level=expert')
    page.wait_for_selector('.rxs li')
    bad = page.evaluate("""()=>{const no=[];for(let z=1;z<=118;z++){document.querySelector(`#pt .tile[data-z="${z}"]`).click();
      const b=document.querySelector('.rvb button');if(!b)continue;b.click();const s=document.querySelector('.rxs');
      if(!s.querySelector('.rc.now')||s.textContent.includes('undefined'))no.push(z);document.querySelector('[data-rw=""]').click()}return no}""")
    assert not bad


@pytest.mark.parametrize('level', ['starter', 'core'])
def test_the_activity_series_and_the_reactions_lead_to_each_other(open_page, level):
    page = open_page(f'#zinc&view=redox&level={level}')
    page.locator('[data-rxd]').first.click()
    page.wait_for_selector('.rxs li')
    assert page.get_attribute('[data-rm=d]', 'aria-pressed') == 'true'
    page.click('[data-rs]')
    page.wait_for_function("location.hash.includes('view=redox')")


def test_the_comparison_fits_a_phone(open_page):
    page = open_page('#zinc&view=rx&with=copper&level=core', 'hu', width=390)
    page.wait_for_selector('.rc')
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
