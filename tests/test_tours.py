"""Every guided tour can be walked to the end, each step opens the view it names, and every question has an answer."""
import collections
import math
import re
from pathlib import Path

import pytest


@pytest.mark.parametrize('lang', ['en', 'hu'])
def test_every_tour_walks_through(open_page, lang):
    page = open_page('', lang)
    tours = page.evaluate('window.TOURS')
    assert {t['lv'] for t in tours} == {1, 2, 3, 4} and len(tours) >= 10
    for i, t in enumerate(tours):
        if not page.is_visible('#tour'):
            page.click('#tourB')
        while not page.query_selector('#tour [data-t]'):
            page.click('#tourP')
        page.evaluate("()=>document.querySelectorAll('#tour details').forEach(d=>d.open=true)")
        page.click(f'#tour [data-t="{i}"]')
        for step in t['steps']:
            want = step['h'].split('view=')[1].split('&')[0]
            try:
                page.wait_for_function("v=>document.querySelector('#modes [data-m][aria-pressed=true]')?.dataset.m===v", arg=want, timeout=15000)
            except Exception:
                got = page.evaluate("[document.querySelector('#modes [data-m][aria-pressed=true]')?.dataset.m,location.hash]")
                raise AssertionError(f"tour {i} {t['en']!r}, step {step['h']}: view {got}")
            assert page.inner_text('#tour p:not(.tn)') == re.sub(r'\[(\d+(?:,\d+)*)\]', lambda m: m[1].replace(',', ', '), step[lang]).replace('e_g', 'eg')
            try:
                page.click('#tourN')
            except Exception as e:
                raise AssertionError(f"tour {i} {t['en']!r}, step {step['h']}: no click in time") from e
        assert len(t['qs']) >= 2
        for k in range(len(t['qs'])):
            page.click('#tour [data-a]')
        assert page.evaluate("[...document.querySelectorAll('#tour .ans')].every(p=>!p.hidden)")
        page.click('#tourN')
        assert not page.is_visible('#tour')


def test_the_list_starts_with_the_tours_of_the_current_level(open_page):
    page = open_page('#view=cat&level=advanced')
    page.click('#tourB')
    first = page.evaluate("+document.querySelector('#tour .tl [data-t]').dataset.t")
    assert page.evaluate('n=>window.TOURS[n].lv', first) == 4


def test_a_beginner_view_in_a_link_keeps_the_beginner_level(open_page):
    page = open_page('#view=bp')
    assert page.evaluate("document.querySelector('#level [aria-pressed=true]').dataset.lv") == '1'


@pytest.mark.parametrize('width', [1440, 390])
def test_the_card_never_covers_the_chosen_element(open_page, width):
    page = open_page('', width=width, height=800)
    page.click('#tour1')
    tours = page.evaluate('window.TOURS')
    for i, t in enumerate(tours):
        page.evaluate('i=>{tour=null}', i) if False else None
        page.evaluate("()=>{const x=document.getElementById('tourX');if(x)x.click()}")
        page.click('#tourB')
        page.evaluate("()=>document.querySelectorAll('#tour details').forEach(d=>d.open=true)")
        page.click(f'#tour [data-t="{i}"]')
        for _ in t['steps']:
            page.wait_for_timeout(250)
            hit = page.evaluate("""()=>{const s=document.querySelector('.tile.sel');if(!s)return false;const a=s.getBoundingClientRect(),b=document.getElementById('tour').getBoundingClientRect();
              return !(a.right<b.left||a.left>b.right||a.bottom<b.top||a.top>b.bottom)}""")
            assert not hit, (t['en'], width)
            page.click('#tourN')


def test_the_start_page_offers_the_first_tour(open_page):
    page = open_page()
    page.click('#tour1')
    assert page.is_visible('#tour') and page.evaluate("document.body.classList.contains('touring')")


def test_a_tour_starts_without_earlier_highlights(open_page):
    page = open_page('#gold&view=cat&only=t')
    assert page.query_selector('.tile.sel') and page.query_selector('.tile.dim')
    page.click('#tourB')
    page.click('#tour [data-t="0"]')
    page.wait_for_timeout(300)
    assert not page.query_selector('.tile.sel') and not page.query_selector('.tile.dim')


def test_tour_starts_at_room_temperature(open_page):
    """A tour that showed the Sun's surface must not leave the next tour at 5772 K."""
    page = open_page('#view=state&t=5772')
    i = page.evaluate("window.TOURS.findIndex(t=>t.steps.some(s=>s.h.startsWith('#view=look')))")
    page.evaluate(f"tourGo({i},0)")
    page.wait_for_timeout(300)
    k = page.evaluate(f"window.TOURS[{i}].steps.findIndex(s=>s.h.startsWith('#view=look'))")
    page.evaluate(f"tourGo({i},{k})")
    page.wait_for_timeout(400)
    assert '298 K' in page.inner_text('#key h2')


@pytest.mark.parametrize('width', [1366, 390])
def test_card_keeps_charts_clear(open_page, width):
    """On chart steps the card must not cover the chart, and the chart must be on screen."""
    page = open_page('', width=width)
    bad = page.evaluate('''async()=>{const out=[];for(const[i,t]of window.TOURS.entries())for(const[s,st]of t.steps.entries()){
      if(!/view=(scat|bond)/.test(st.h))continue;tourGo(i,s);await new Promise(r=>setTimeout(r,450));
      const g=document.querySelector('#ana svg').getBoundingClientRect(),c=document.getElementById('tour').getBoundingClientRect(),
        o=Math.max(0,Math.min(g.right,c.right)-Math.max(g.left,c.left))*Math.max(0,Math.min(g.bottom,c.bottom)-Math.max(g.top,c.top));
      if(o>0.05*g.width*g.height||g.top<-40)out.push([i,s,Math.round(o/(g.width*g.height)*100),Math.round(g.top)])}return out}''')
    assert not bad


def test_card_can_hide_its_text(open_page):
    page = open_page('')
    page.evaluate("tourGo(0,0)")
    page.wait_for_timeout(300)
    page.click('#tourM')
    assert page.evaluate("getComputedStyle(document.querySelector('#tour>p:not(.tn)')).display") == 'none'
    page.click('#tourN')
    page.wait_for_timeout(300)
    assert page.evaluate("document.getElementById('tour').classList.contains('min')")


def test_the_card_can_be_dragged_and_put_back(open_page):
    page = open_page('', width=1400, height=900)
    page.click('#tour1')
    g = page.locator('#tourG').bounding_box()
    page.mouse.move(g['x'] + 5, g['y'] + 5)
    page.mouse.down()
    page.mouse.move(700, 300, steps=5)
    page.mouse.up()
    b = page.locator('#tour').bounding_box()
    assert abs(b['y'] - 300) < 60
    page.click('#tourN')
    assert abs(page.locator('#tour').bounding_box()['y'] - b['y']) < 2
    page.dblclick('#tourG')
    assert page.evaluate("document.body.classList.contains('tdock')||(s=>s.left==='16px'||s.right==='16px')(document.getElementById('tour').style)")


def test_the_puzzle_card_can_be_dragged_and_put_back(open_page):
    page = open_page('', width=1400, height=900)
    page.click('#pzB')
    home = page.locator('#pz').bounding_box()
    g = page.locator('#pzG').bounding_box()
    page.mouse.move(g['x'] + 5, g['y'] + 5)
    page.mouse.down()
    page.mouse.move(700, 300, steps=5)
    page.mouse.up()
    b = page.locator('#pz').bounding_box()
    assert abs(b['y'] - 300) < 60 and abs(b['x'] - home['x']) > 100
    page.click('#pzN')  # the next puzzle stays where the reader has put the card
    n = page.locator('#pz').bounding_box()
    assert abs(n['x'] - b['x']) < 2 and abs(n['y'] - b['y']) < 2
    page.focus('#pzG')
    page.keyboard.press('ArrowLeft')
    assert abs(page.locator('#pz').bounding_box()['x'] - b['x'] + 24) < 2
    page.keyboard.press('Home')
    assert page.evaluate("(s=>s.left==='16px'||s.right==='16px')(document.getElementById('pz').style)")


def test_the_story_window_can_be_moved(open_page):
    page = open_page('#gold&view=story', width=1500, height=900)
    if page.locator('#sto').is_hidden():
        page.click('#stoB')
    h = page.locator('#sto .sh h2').bounding_box()
    page.mouse.move(h['x'] + 2, h['y'] + 5)
    page.mouse.down()
    page.mouse.move(200, 120, steps=5)
    page.mouse.up()
    b = page.locator('#sto').bounding_box()
    assert b['x'] < 400 and b['y'] > 40
    page.dblclick('#stoG')
    assert page.evaluate("document.getElementById('sto').style.left") == ''


def test_a_moved_card_steps_aside_from_the_chosen_tile(open_page):
    page = open_page('', width=1400, height=900)
    i = page.evaluate("TOURS.findIndex(t=>t.steps.some(s=>/^#[a-z]+&/.test(s.h)))")
    page.evaluate(f"tourGo({i},0)")
    page.wait_for_timeout(300)
    s = page.evaluate(f"TOURS[{i}].steps.findIndex(s=>/^#[a-z]+&/.test(s.h))")
    page.evaluate(f"tourGo({i},{s})")
    page.wait_for_timeout(800)
    r = page.locator('#pt .tile.sel').bounding_box()
    g = page.locator('#tourG').bounding_box()
    page.mouse.move(g['x'] + 5, g['y'] + 5)
    page.mouse.down()
    page.mouse.move(r['x'] + 5, r['y'] + 5, steps=5)
    page.mouse.up()
    page.evaluate(f"tourGo({i},{s})")
    page.wait_for_timeout(900)
    c = page.locator('#tour').bounding_box()
    over = c['x'] < r['x'] + r['width'] and c['x'] + c['width'] > r['x'] and c['y'] < r['y'] + r['height'] and c['y'] + c['height'] > r['y']
    assert not over


def test_a_step_opens_at_its_first_line(open_page):
    """Reading a long step to its end must not leave the next one scrolled down."""
    page = open_page('#view=cat&level=university')
    n = page.evaluate("window.TOURS.findIndex(t=>t.en.startsWith('How sure are we'))")
    page.set_viewport_size({'width': 1300, 'height': 640})
    page.click('#tourB')
    page.click(f'#tour [data-t="{n}"]')
    for _ in page.evaluate('n=>window.TOURS[n].steps.slice(1)', n):
        page.evaluate("()=>{const c=document.getElementById('tour');c.scrollTop=c.scrollHeight}")
        page.evaluate("document.getElementById('tourN').click()")
        page.wait_for_timeout(50)
        assert page.evaluate("document.getElementById('tour').scrollTop") == 0


def test_uncertainty_tour_quotes_the_values_on_the_page(open_page):
    page = open_page('')
    text = page.evaluate("(t=>t.steps.map(s=>s.en).join(' '))(window.TOURS.find(t=>t.en.startsWith('How sure are we')))")
    e = page.evaluate("Object.fromEntries(TEST.E.map(e=>[e.s,{mp:e.mp,bp:e.bp,ie:e.ie,ea:e.ea,en:e.en,tc:e.tc}]))")
    assert f"{e['Ga']['bp']:.0f} K" in text and f"{e['W']['bp']:.0f} K" in text and f"{e['W']['mp']:.0f} K" in text
    assert f"{(e['H']['ie'] + e['H']['ea']) / 2 / 96.485:.2f} eV" in text and f"{e['H']['en']:.2f}, the value shown" in text
    assert f"{e['Lr']['ie'] / 96.485:.2f} eV" in text
    assert f"({e['Cu']['tc']} and {e['Au']['tc']})" in text and f"({e['Pr']['tc']} and {e['Sm']['tc']})" in text


def test_tours_build_on_earlier_ones(open_page):
    """Every tour names what it builds on: tours that exist, stand earlier in the list and are not from a higher level."""
    page = open_page('')
    tours = page.evaluate('window.TOURS.map(t=>({en:t.en,lv:t.lv,pre:t.pre}))')
    names = [t['en'] for t in tours]
    assert [t['lv'] for t in tours] == sorted(t['lv'] for t in tours)
    for i, t in enumerate(tours):
        for p in t['pre']:
            assert p in names[:i], (t['en'], p)
    page.evaluate("tourGo(TOURS.findIndex(t=>t.en==='Why do atoms join together?'),0)")
    assert 'Builds on: What is an atom like?' in page.inner_text('#tour .pre')
    page.click('#tour .pre button')
    assert 'What is an atom like?' in page.inner_text('#tourH')


def test_next_tours_never_jump_two_levels(open_page):
    page = open_page('')
    jumps = page.evaluate("""TOURS.flatMap((t,i)=>{tourGo(i,t.steps.length);return[...document.querySelectorAll('#tour .tl [data-t]')].map(b=>TOURS[b.dataset.t]).filter(n=>n.lv>t.lv+1).map(n=>[t.en,n.en])})""")
    assert not jumps


def test_the_core_tours_stand_in_threads(open_page):
    page = open_page('#view=cat&level=core', 'hu')
    page.click('#tourB')
    seen = page.evaluate("[...document.querySelectorAll('#tour h4')].map(h=>[h.textContent,(h.nextElementSibling.matches('p')?h.nextElementSibling:h).nextElementSibling.children.length])")
    assert seen == [['Atom és kötés', 5], ['A táblázat rendje', 5], ['Reakciók', 6], ['Elemcsaládok', 10], ['Fény, atommag, történelem', 4]]
    assert 'Tetszőleges sorrendben' in page.evaluate("[...document.querySelectorAll('#tour h4')].find(h=>h.textContent==='Elemcsaládok').nextElementSibling.textContent")


def test_every_step_opens_at_the_level_of_its_tour(open_page):
    page = open_page('')
    names = ['starter', 'core', 'higher', 'expert']
    for t in page.evaluate('window.TOURS'):
        for s in t['steps']:
            level = s['h'].split('level=')[1].split('&')[0] if 'level=' in s['h'] else 'starter'
            assert {'beginner': 1, 'intermediate': 3, 'advanced': 4}.get(level) == t['lv'] or names.index(level) + 1 == t['lv'], (t['en'], s['h'])


def test_core_tours_keep_volts_to_the_redox_tour_and_leave_orbitals_to_the_advanced_level(open_page):
    page = open_page('')
    for t in page.evaluate('window.TOURS.filter(t=>t.lv===2&&!["redox","electrolysis"].includes(t.id))'):
        text = ' '.join(x['en'] for x in t['steps'] + [y[k] for y in t['qs'] for k in 'qa'])
        for word in (' V)', ' V ', 'E°', ' volt', '18-electron', 'charge transfer', 'spin'):
            assert word not in text, (t['en'], word)


def test_the_new_tours_quote_the_values_on_the_page(open_page):
    page = open_page('')
    text = dict(page.evaluate("window.TOURS.map(t=>[t.en,t.steps.map(s=>s.en).join(' ')])"))
    e = page.evaluate("Object.fromEntries(TEST.E.map(e=>[e.s,e]))")
    ions = text['Ions: atoms with a charge']
    for s, protons in (('O', 8), ('Na', 11), ('Al', 13)):
        assert f"({protons} protons, {e[s]['ion']:.0f} pm)" in ions
    mole = text['How much is a mole?']
    assert abs(float(e['Fe']['mass']) - 55.85) < .01 and '55.85 g/mol' in mole and f"{e['Na']['ie']:.0f} kJ/mol" in mole and '23.8 cm³/mol' in mole
    assert abs(e['Na']['vol'] - 23.8) < 0.2
    bonds = text['Chemical bonds']
    for s in ('F', 'Cs', 'C', 'H', 'O', 'Na', 'Cl'):
        assert f"{e[s]['en']:.2f}" in bonds, s
    cell = text['Redox potentials and the galvanic cell']
    assert f"{e['Cu']['E0'] - e['Zn']['E0']:.2f} V" in cell and f"{e['Ag']['E0'] - e['Cu']['E0']:.2f} V" in cell


def test_ionisation_tour_quotes_the_series_and_opens_its_chart(open_page):
    page = open_page('#sodium&view=ie&level=higher')
    text = dict(page.evaluate("window.TOURS.map(t=>[t.en,t.steps.map(s=>s.en).join(' ')])"))['What do the ionisation jumps tell?']
    x = page.evaluate("Object.fromEntries(['Na','Mg','Al'].map(s=>[s,TEST.ies(TEST.E.find(e=>e.s===s)).map(Math.round)]))")
    assert f"{x['Na'][0]} kJ/mol" in text and abs(x['Na'][1] - 4560) < 10
    assert f"{x['Mg'][0]}, {x['Mg'][1]:,}" in text and abs(x['Mg'][2] - 7733) < 2
    assert f"{x['Al'][0]}, {x['Al'][1]:,}, {x['Al'][2]:,} and then {x['Al'][3]:,} kJ/mol" in text
    page.evaluate("tourGo(TOURS.findIndex(t=>t.en==='What do the ionisation jumps tell?'),0)")
    page.wait_for_timeout(600)
    text = page.inner_text('#qbody')
    assert text.index('Taking the electrons off one by one') < text.index('Unpaired electrons')
    page = open_page('#sodium&view=spin&level=higher')
    text = page.inner_text('#qbody')
    assert text.index('Taking the electrons off one by one') > text.index('Unpaired electrons')


def test_crystal_tour_quotes_the_lattices_on_the_page(open_page):
    text = ''
    for name, words in {'polonium': ('6 ×', '52%'), 'iron': ('8 ×', '68%'), 'copper': ('12 × 256 pm', '74%', 'a = 362 pm'), 'magnesium': ('12 ×', '74%'), 'silicon': ('4 ×', '34%')}.items():
        page = open_page(f'#{name}&view=lat&level=higher')
        panel = page.inner_text('#info')
        text = text or page.evaluate("window.TOURS.find(t=>t.en==='How are the atoms of a crystal arranged?').steps.map(s=>s.en).join(' ')")
        for w in words:
            assert w in panel, (name, w)
    for w in ('52%', '68%', '74%', '34%', '256 pm', '362 pm', '128 pm'):
        assert w in text
    assert abs(4 * 63.55 / 6.022e23 / (362e-10) ** 3 - 8.9) < .05


def test_the_tours_of_the_plan_are_all_there(open_page):
    page = open_page('')
    levels = page.evaluate('window.TOURS.map(t=>t.lv)')
    assert [levels.count(v) for v in (1, 2, 3, 4)] == [12, 30, 20, 9]


def test_starter_steps_stay_short_and_free_of_later_words(open_page):
    """The newer Starter tours: at most 60 words a step, and none of the words that later levels introduce."""
    page = open_page('')
    for t in page.evaluate("window.TOURS.filter(t=>/^(How do we recognise|What are you made|Elements, compounds|What happens in a chem|Who gives)/.test(t.en))"):
        for s in t['steps']:
            assert len(s['en'].split()) <= 62 and len(s['hu'].split()) <= 60, s['en']
        text = ' '.join(s['en'] for s in t['steps']).replace('molecule', '')
        for word in ('electronegativ', 'orbital', 'oxidation', 'covalent', 'isotope', 'kJ', ' mole', ' mol '):
            assert word not in text, word


def test_spectra_tour_selects_the_level_it_talks_about(open_page):
    page = open_page('', 'hu')
    i = page.evaluate("TOURS.findIndex(t=>t.en==='Spectra and energy levels')")
    for step, want in ((1, '2p⁶ 3p'), (5, '³S')):
        page.evaluate(f'tourGo({i},{step})')
        page.wait_for_timeout(1300)
        assert want in page.locator('#qls option:checked').inner_text()
    j = page.evaluate("TOURS.findIndex(t=>t.en==='Complexes')")
    page.evaluate(f'tourGo({j},3)')
    page.wait_for_timeout(1300)
    assert page.get_attribute('#cfstrong', 'aria-pressed') == 'true'
    assert 'e_g' not in page.inner_text('#tour') and page.locator('#tour sub').count() == 1


def test_spectra_tour_quotes_the_measured_levels(open_page):
    page = open_page('#hydrogen&view=exc&level=university')
    text = page.evaluate("window.TOURS.find(t=>t.en==='Spectra and energy levels').steps.map(s=>s.en).join(' ')")
    for name, values in {'hydrogen': ('10.2', '12.09', '12.75'), 'helium': ('19.82',), 'carbon': ('1.26', '2.68'), 'sodium': ('2.10',)}.items():
        page = open_page(f'#{name}&view=exc&level=university')
        shown = page.text_content('#qls')
        for v in values:
            assert v in shown and v in text, (name, v)


FIG = "(()=>{const i=TOURS.findIndex(t=>t.steps.some(s=>s.fig==='spectrum'));return[i,TOURS[i].steps.findIndex(s=>s.fig==='spectrum')]})()"


@pytest.mark.parametrize('lang,width,height', [('en', 1440, 950), ('hu', 1440, 950), ('hu', 390, 800)])
def test_a_figure_in_the_card(open_page, lang, width, height):
    page = open_page('', lang=lang, width=width, height=height)
    page.evaluate(f'(([i,s])=>tourGo(i,s))({FIG})')
    page.wait_for_timeout(400)
    fig = page.locator('#tourF')
    assert len(fig.get_attribute('aria-label')) > 100
    # the whole figure and the first lines of the text are seen without scrolling, and the buttons of the card stay clear of it
    assert page.evaluate("""()=>{const r=q=>document.querySelector(q).getBoundingClientRect(),f=r('#tourF'),x=r('#tourX'),b=r('#tour>.tr'),p=r('#tour .tfg>p');
      return f.top>=x.bottom&&f.width>250&&p.top+90<b.top&&b.bottom<=innerHeight+1}""")
    assert '589' in fig.get_attribute('aria-label')
    fig.click()
    assert page.is_visible('#figZ svg') and page.evaluate("document.querySelector('#figZ svg').getBoundingClientRect().width") >= 640
    page.keyboard.press('Escape')
    page.wait_for_selector('#figZ', state='detached')
    assert page.is_visible('#tour')
    assert page.evaluate('document.activeElement.id') == 'tourF'
    page.click('#tourM')
    assert not page.is_visible('#tourF')
    page.click('#tourM')
    page.evaluate(f'(([i])=>tourGo(i,0))({FIG})')
    assert page.locator('#tourF').count() == 0 and not page.evaluate("document.getElementById('tour').classList.contains('fig')")


def test_every_figure_named_in_a_step_exists(open_page):
    page = open_page()
    assert page.evaluate("(F=>TOURS.flatMap(t=>t.steps).filter(s=>s.fig).map(s=>s.fig).filter(f=>typeof F[f]!=='function'))(window.TOURFIGS({tr:x=>x,wl:()=>'red',sel:()=>null,flame:()=>[],bc:{},num:String}))") == []


def test_the_figure_follows_the_chosen_element(open_page):
    page = open_page('', width=1440, height=950)
    page.evaluate(f'(([i,s])=>tourGo(i,s))({FIG})')
    page.wait_for_timeout(400)
    label = lambda: page.get_attribute('#tourF', 'aria-label')
    page.click('#pt .tile[data-z="55"]')
    assert '456' in label() or '455' in label()
    page.click('[data-fe=Cu]')
    assert page.evaluate("document.querySelector('#pt .tile.sel').dataset.z") == '29'
    assert page.get_attribute('[data-fe=Cu]', 'aria-pressed') == 'true' and 'CuCl' in page.inner_text('#tour')
    # an element without a flame colour says so; every coloured one has a spectrum
    page.click('#pt .tile[data-z="26"]')
    assert 'gives no colour here' in page.inner_text('#tour')
    for b in page.locator('[data-fe]').all():
        s = b.get_attribute('data-fe')
        page.click(f'[data-fe={s}]')
        assert ' nm.' in label(), s


def test_the_title_of_a_tour_is_large_on_its_first_step(open_page):
    page = open_page('', width=1440, height=950)
    page.evaluate("tourGo(TOURS.findIndex(t=>t.en.startsWith('Shells and')),0)")
    assert page.evaluate("parseFloat(getComputedStyle(document.getElementById('tourH')).fontSize)") >= 22
    assert page.locator('#tourH').bounding_box()['width'] > 200


@pytest.mark.parametrize('fig', [False, True])
def test_the_card_can_be_resized(open_page, fig):
    page = open_page('', width=1440, height=950)
    page.evaluate(f'(([i,s])=>tourGo(i,{"s" if fig else 0}))({FIG})')
    page.wait_for_timeout(400)
    a, r = page.locator('#tour').bounding_box(), page.locator('.rz.l').bounding_box()
    w = page.locator('#tourF').bounding_box()['width'] if fig else 0
    page.mouse.move(r['x'] + 10, r['y'] + 12)
    page.mouse.down()
    page.mouse.move(r['x'] - 390, r['y'] - 40, steps=6)
    page.mouse.up()
    b = page.locator('#tour').bounding_box()
    assert abs(b['width'] - a['width'] - 400) < 6 and abs(b['x'] + b['width'] - a['x'] - a['width']) < 6
    if fig:
        assert page.locator('#tourF').bounding_box()['width'] > w + 40
    page.click('#tourN')
    page.wait_for_timeout(300)
    assert abs(page.locator('#tour').bounding_box()['width'] - b['width']) < 3
    page.focus('.rz.r')
    page.keyboard.press('ArrowLeft')
    assert page.locator('#tour').bounding_box()['width'] < b['width'] - 15
    page.click('#tourX')
    assert page.is_hidden('#tour')
    page.evaluate(f'(([i,s])=>tourGo(i,s))({FIG})')
    page.dblclick('#tourG')
    assert page.evaluate("document.body.classList.contains('tdock')&&!document.getElementById('tour').style.width")


def test_the_letters_of_the_subshells_come_from_series_of_lines(open_page):
    page = open_page('', width=1440, height=950)
    step = "f=>{const i=TOURS.findIndex(t=>t.steps.some(s=>s.fig===f));tourGo(i,TOURS[i].steps.findIndex(s=>s.fig===f))}"
    label = lambda: page.get_attribute('#tourF', 'aria-label')
    page.evaluate(step, 'series')
    page.wait_for_timeout(300)
    assert '616, 515' in label() and page.locator('[data-fe]').count() == 3
    page.click('[data-fe=Li]')
    assert '671' in label() and '610, 460' in label()
    page.evaluate(step, 'letters')
    page.wait_for_timeout(300)
    # every arrow of a series starts from the level whose letter the series gave
    for k in 'spdf':
        page.click(f'[data-fk={k}]')
        jumps = re.findall(r'(\d)([spdf]) → \d[spdf]: (\d+) nm', label())
        assert jumps and all(j[1] == k for j in jumps), k
        assert page.get_attribute(f'[data-fk={k}]', 'aria-pressed') == 'true'
    page.evaluate(step, 'shell3')
    page.wait_for_timeout(300)
    assert '3s lies at 496' in label()


def test_series_and_levels_fit_each_other(open_page):
    """The wavelength of a jump follows from the levels in kJ/mol (119627 / difference = nm), and the lines are those of quantum-data.js."""
    page = open_page('')
    src = page.evaluate("fetch('tourfigs.js').then(r=>r.text())")
    lv = {n: int(e) for n, e in re.findall(r"\['(\d[spdf])',(\d+)\]", src)}
    jumps = re.findall(r"\['(\d[spdf])','(\d[spdf])',(\d+)\]", src)
    assert len(jumps) == 9
    for a, b, nm in jumps:
        assert abs(119627 / (lv[a] - lv[b]) / float(nm) - 1) < 0.012, (a, b, nm)
    na = page.evaluate('QDATA.S.Na.map(x=>x[0])')
    for w in (616.1, 515.3, 568.8, 498.3, 466.9, 449.8, 439.3, 589.0):
        assert any(abs(w - x) < 0.2 for x in na), w


def test_the_halogen_figures(open_page):
    page = open_page('', width=1440, height=950)
    go = "f=>{const i=TOURS.findIndex(t=>t.steps.some(s=>s.fig===f));tourGo(i,TOURS[i].steps.findIndex(s=>s.fig===f))}"
    label = lambda: page.get_attribute('#tourF', 'aria-label')
    page.evaluate(go, 'displace')
    page.wait_for_timeout(300)
    # a halogen frees only those below it
    for x, n in (('Cl', 2), ('Br', 1), ('I', 0)):
        page.click(f'[data-fk={x}]')
        assert label().count('set free') == n, x
    page.evaluate(go, 'silver')
    page.wait_for_timeout(300)
    assert 'Cl⁻: white; Br⁻: cream; I⁻: yellow' in label()
    page.click('[data-fk="1"]')
    assert 'Cl⁻: dissolves; Br⁻: cream; I⁻: yellow' in label()
    page.click('[data-fk="2"]')
    assert 'Cl⁻: dissolves; Br⁻: dissolves; I⁻: yellow' in label()


def test_the_figures_of_the_oxygen_group(open_page):
    page = open_page('', width=1440, height=950)
    go = "f=>{const i=TOURS.findIndex(t=>t.steps.some(s=>s.fig===f));tourGo(i,TOURS[i].steps.findIndex(s=>s.fig===f))}"
    label = lambda: page.get_attribute('#tourF', 'aria-label')
    page.evaluate(go, 'hydrides')
    page.wait_for_timeout(300)
    assert 'H₂O: 100 °C; H₂S: −60 °C' in label()
    page.click('[data-fk=ang]')
    assert 'H₂O: 104.5°' in label()
    page.evaluate(go, 'road')
    page.wait_for_timeout(300)
    for k, eq in (('burn', 'S + O₂ → SO₂'), ('contact', '2 SO₂ + O₂ ⇌ 2 SO₃'), ('water', 'SO₃ + H₂O → H₂SO₄'), ('vol', '2 H₂S + SO₂ → 3 S + 2 H₂O')):
        page.click(f'[data-fk={k}]')
        assert eq in label()


def test_the_figures_of_the_alkali_metals(open_page):
    page = open_page('', width=1440, height=950)
    go = "f=>{const i=TOURS.findIndex(t=>t.steps.some(s=>s.fig===f));tourGo(i,TOURS[i].steps.findIndex(s=>s.fig===f))}"
    label = lambda: page.get_attribute('#tourF', 'aria-label')
    page.evaluate(go, 'alktrend')
    page.wait_for_timeout(300)
    # the drawn values are those of the page
    want = page.evaluate("[3,11,19,37,55].map(z=>{const e=TEST.E[z-1];return[e.s,Math.round(e.mp-273.15),e.d.toFixed(2),Math.round(e.ie)]})")
    for k, i in (('mp', 1), ('d', 2), ('ie', 3)):
        page.click(f'[data-fk={k}]')
        for w in want:
            v = float(re.search(rf'\b{w[0]} (\d+(?:\.\d+)?)', label())[1])
            assert abs(v - float(w[i])) <= (0.011 if k == 'd' else 1), (k, w, v)
    page.evaluate(go, 'alkwater')
    page.wait_for_timeout(300)
    for m, word in (('Li', 'fizzes'), ('Na', 'silvery ball'), ('K', 'lilac'), ('Rb', 'denser'), ('Cs', 'explodes')):
        page.click(f'[data-fk={m}]')
        assert word in label() and f'2 {m}OH + H₂' in label()


def test_the_numbers_in_a_tour_lead_to_its_sources(open_page):
    page = open_page('', 'hu')
    seen = 0
    for i, t in enumerate(page.evaluate('window.TOURS')):
        for k, s in enumerate(t['steps']):
            marks = {l: re.findall(r'\[(\d+(?:,\d+)*)\]', s[l]) for l in ('en', 'hu')}
            assert marks['en'] == marks['hu'], (t['en'], k + 1)
            used = [int(n) for m in marks['en'] for n in m.split(',')]
            src = s.get('src', [])
            assert list(dict.fromkeys(used)) == list(range(1, len(src) + 1)), (t['en'], k + 1)
            assert all(u.startswith('https://') for u in src) and len(set(src)) == len(src)
            if src:
                seen += 1
                page.evaluate('([i,k])=>tourGo(i,k)', [i, k])
                got = page.evaluate("[...document.querySelectorAll('#tour .rf0 a')].map(a=>[a.getAttribute('href'),a.textContent,a.target,a.getAttribute('aria-label')])")
                assert got == [[src[n - 1], str(n), '_blank', f'Forrás {n}'] for n in used]
    assert seen == 508
    # the family tours have them, but for three steps that argue from the values of the page or open a question
    assert sum(not s.get('src') for t in page.evaluate("window.TOURS.filter(t=>t.th==='Families of elements')") for s in t['steps']) == 3


def test_the_figures_of_the_alkaline_earth_metals(open_page):
    page = open_page('', width=1440, height=950)
    go = "f=>{const i=TOURS.findIndex(t=>t.en.startsWith('The alkaline earth'));tourGo(i,TOURS[i].steps.findIndex(s=>s.fig===f))}"
    label = lambda: page.get_attribute('#tourF', 'aria-label')
    page.evaluate(go, 'earthtrend')
    page.wait_for_timeout(300)
    # the drawn values are those of the page
    want = page.evaluate("[4,12,20,38,56].map(z=>{const e=TEST.E[z-1];return[e.s,Math.round(e.mp-273.15),e.d.toFixed(2),Math.round(e.ie)]})")
    for k, i in (('mp', 1), ('d', 2), ('ie', 3)):
        page.click(f'[data-fk={k}]')
        for w in want:
            v = float(re.search(rf'\b{w[0]} (\d+(?:\.\d+)?)', label())[1])
            assert abs(v - float(w[i])) <= (0.011 if k == 'd' else 1), (k, w, v)
    page.evaluate(go, 'earthwater')
    page.wait_for_timeout(300)
    page.click('[data-fk=Be]')
    assert 'nothing is seen' in label() and 'H₂' not in label()
    for m in ('Mg', 'Ca', 'Sr', 'Ba'):
        page.click(f'[data-fk={m}]')
        assert f'{m} + 2 H₂O → {m}(OH)₂ + H₂' in label()
    page.evaluate(go, 'spectrum')
    page.wait_for_timeout(300)
    # the step begins with calcium, though no element is chosen
    assert 'calcium' in label().lower() and page.get_attribute('[data-fe=Ca]', 'aria-pressed') == 'true'
    page.click('[data-fe=Ba]')
    assert 'barium' in label().lower()
    page.evaluate(go, 'limecycle')
    page.wait_for_timeout(300)
    for k, eq in (('heat', 'CaCO₃ → CaO + CO₂'), ('water', 'CaO + H₂O → Ca(OH)₂'), ('air', 'Ca(OH)₂ + CO₂ → CaCO₃ + H₂O'), ('cave', 'CaCO₃ + H₂O + CO₂ ⇌ Ca(HCO₃)₂')):
        page.click(f'[data-fk={k}]')
        assert eq in label()
    page.evaluate(go, 'solubility')
    page.wait_for_timeout(300)
    page.click('[data-fk=OH]')
    assert 'Mg²⁺: white' in label() and 'Ba²⁺: stays clear' in label()
    page.click('[data-fk=SO4]')
    assert 'Mg²⁺: stays clear' in label() and 'Ba²⁺: white' in label()


def test_magnesium_in_the_tour_has_the_ionisation_energies_of_the_page(open_page):
    page = open_page('')
    x = page.evaluate("TEST.ies(TEST.E[11]).slice(0,3).map(Math.round)")
    text = page.evaluate("TOURS.find(t=>t.en.startsWith('The alkaline earth')).steps[2].en")
    # the page works from eV rounded to two decimals, so the last digit may differ by one
    want = [int(n) for n in re.findall(r'\b\d{3,4}\b', text)]
    assert len(want) == 3 and all(abs(a - b) <= 1 for a, b in zip(want, x)), (want, x)


def test_the_figures_of_hydrogen(open_page):
    """The bars match the data and the table follows; protons move over; heavy ice lies below ordinary ice."""
    page = open_page('', width=1440, height=950)
    go = "f=>{const i=TOURS.findIndex(t=>t.id==='hydrogen');tourGo(i,TOURS[i].steps.findIndex(s=>s.fig===f))}"
    label = lambda: page.get_attribute('#tourF', 'aria-label').replace(',', '')
    page.evaluate(go, 'hplace')
    page.wait_for_timeout(300)
    want = page.evaluate("[3,1,9].map(z=>{const e=TEST.E[z-1];return[e.s,e.ie,e.en,e.bp]})")
    for i, (k, tol) in enumerate((('ie', .6), ('en', .006), ('bp', .6))):
        page.click(f'[data-fk={k}]')
        assert page.get_attribute('#modes button[data-m][aria-pressed=true]', 'data-m') == k
        for w in want:
            shown = float(re.search(rf'\b{w[0]} (\d+(?:\.\d+)?)', label())[1])
            assert abs(shown - w[i + 1]) <= tol, (k, w, shown)
    for fig, end in (('hgive', 'H₃O⁺ + Cl⁻'), ('htake', 'Na⁺ + OH⁻ + H₂')):
        page.evaluate(go, fig)
        page.wait_for_timeout(300)
        assert end not in label()
        page.click('[data-fk=after]')
        assert end in label()
    page.evaluate(go, 'hisotopes')
    page.wait_for_timeout(300)
    page.click('[data-fk=ice]')
    assert 'lies at the bottom' in label()


def test_the_figures_of_period_3(open_page):
    """The bars match the data, the table follows, and the pH scale runs from basic to acidic."""
    page = open_page('', width=1440, height=950)
    go = "f=>{const i=TOURS.findIndex(t=>t.id==='period3');tourGo(i,TOURS[i].steps.findIndex(s=>s.fig===f))}"
    label = lambda: page.get_attribute('#tourF', 'aria-label').replace(',', '').replace('−', '-')
    want = page.evaluate("[11,12,13,14,15,16,17,18].map(z=>{const e=TEST.E[z-1];return[e.s,{rad:e.rad,en:e.en,ie:e.ie,mp:e.mp-273.15,cond:e.rho?1000/e.rho:null}]})")
    for fig, keys in (('p3atoms', ('rad', 'en', 'ie')), ('p3matter', ('mp', 'cond'))):
        page.evaluate(go, fig)
        page.wait_for_timeout(300)
        for k in keys:
            page.click(f'[data-fk={k}]')
            assert page.get_attribute('#modes button[data-m][aria-pressed=true]', 'data-m') == k
            for s, v in want:
                shown = re.search(rf'\b{s} (-?\d+(?:\.\d+)?|–)', label())[1]
                assert (shown == '–') == (v[k] is None), (k, s, shown)
                if v[k] is not None:
                    assert abs(float(shown) - v[k]) <= {'en': .006, 'cond': .06}.get(k, .7), (k, s, shown, v[k])
    page.evaluate(go, 'p3water')
    page.wait_for_timeout(300)
    page.click('[data-fk=ox]')
    assert 'Na₂O pH 14' in label() and 'SiO₂ no reaction' in label() and 'SO₃ pH 0' in label()
    page.click('[data-fk=cl]')
    assert 'NaCl pH 7' in label()


def test_the_figures_of_the_transition_metals(open_page):
    """The numbers match the data, the table follows, and the cycle closes."""
    page = open_page('', width=1440, height=950)
    go = "f=>{const i=TOURS.findIndex(t=>t.id==='dmetals');tourGo(i,TOURS[i].steps.findIndex(s=>s.fig===f))}"
    label = lambda: page.get_attribute('#tourF', 'aria-label')
    want = page.evaluate("[21,22,23,24,25,26,27,28,29,30].map(z=>{const e=TEST.E[z-1];return[e.s,{mp:e.mp,rad:e.rad,dens:e.d},e.oxC]})")
    page.evaluate(go, 'dtrend')
    page.wait_for_timeout(300)
    for k in ('mp', 'rad', 'dens'):
        page.click(f'[data-fk={k}]')
        assert page.get_attribute('#modes button[data-m][aria-pressed=true]', 'data-m') == k
        for s, v, _ in want:
            shown = float(re.search(rf'\b{s} (\d+(?:\.\d+)?)', label().replace(',', ''))[1])
            assert abs(shown - v[k]) <= (.06 if k == 'dens' else .6), (k, s, shown)
    page.evaluate(go, 'dstates')
    page.wait_for_timeout(300)
    for s, _, ox in want:
        assert f"{s} {', '.join(f'+{v}' for v in ox)}" in label()
    page.evaluate(go, 'dcount')
    page.wait_for_timeout(300)
    page.click('[data-fk=atom]')
    assert 'Sc 1 + 2' in label() and 'Cr 5 + 1' in label() and 'Zn 10 + 2' in label()
    page.click('[data-fk=ion]')
    assert 'Sc³⁺ 0' in label() and 'Cu²⁺ 9' in label() and 'Zn²⁺ 10' in label()
    page.evaluate(go, 'dcycle')
    page.wait_for_timeout(300)
    page.click('[data-fk="1"]')
    assert '2 V₂O₄ + O₂ → 2 V₂O₅' in label()


def test_the_figures_on_why_reactions_happen(open_page):
    """The sums come out: bonds, arrangements, and the entropy of limestone at three temperatures."""
    from math import comb
    page = open_page('', width=1440, height=950)
    go = "f=>{const i=TOURS.findIndex(t=>t.id==='whyreact');tourGo(i,TOURS[i].steps.findIndex(s=>s.fig===f))}"
    label = lambda: page.get_attribute('#tourF', 'aria-label')
    page.evaluate(go, 'wbonds')
    page.wait_for_timeout(300)
    for k, text in (('break', f'436 + 243 = {436 + 243}'), ('form', f'2 × 432 = {2 * 432}'), ('sum', f'{864 - 679} kJ go off')):
        page.click(f'[data-fk={k}]')
        assert text in label()
    page.evaluate(go, 'whill')
    page.wait_for_timeout(300)
    page.click('[data-fk=cat]')
    assert 'have not moved' in label()
    page.evaluate(go, 'wspread')
    page.wait_for_timeout(300)
    page.click('[data-fk=later]')
    assert f'{comb(10, 5)} of the {2 ** 10}' in label()
    page.evaluate(go, 'wlime')
    page.wait_for_timeout(300)
    for c, grows in ((25, False), (600, False), (1000, True)):
        page.click(f'[data-fk="{c}"]')
        total = 161 + round(-178321 / (c + 273.15))
        assert f"together: {'+' if grows else ''}{round(total)}." in label() and ('grows' in label()) == grows


def test_the_figures_on_conductors(open_page):
    """Copper loses and silicon gains with heat, the junction is a valve, and the gap gives the wavelength."""
    from math import exp
    page = open_page('', width=1440, height=950)
    go = "f=>{const i=TOURS.findIndex(t=>t.id==='conductors');tourGo(i,TOURS[i].steps.findIndex(s=>s.fig===f))}"
    label = lambda: page.get_attribute('#tourF', 'aria-label')
    page.evaluate(go, 'cscale')
    page.wait_for_timeout(300)
    assert 'silver −8' in label() and 'sulfur 15' in label()
    page.evaluate(go, 'cbands')
    page.wait_for_timeout(300)
    assert '1.1 eV' in label() and '5.5 eV' in label()
    page.evaluate(go, 'cheat')
    page.wait_for_timeout(300)
    for c, cu in ((100, '0.8'), (200, '0.6')):
        page.click(f'[data-fk="{c}"]')
        r = (c + 273.15) / 298.15
        si = r ** -.9 * exp(-1.12 / 2 / 8.617e-5 * (1 / (c + 273.15) - 1 / 298.15))
        shown = float(re.search(r'silicon: ([\d,\u202f ]+)×', label())[1].replace(',', '').replace('\u202f', '').replace(' ', ''))
        assert f'copper: {cu}×' in label() and abs(shown / si - 1) < .15
    page.evaluate(go, 'cjunction')
    page.wait_for_timeout(300)
    for k, text in (('fwd', 'current flows'), ('rev', 'almost no current')):
        page.click(f'[data-fk={k}]')
        assert text in label()
    page.evaluate(go, 'cgap')
    page.wait_for_timeout(300)
    for k, gap in (('C', 5.5), ('CdS', 2.6), ('HgS', 2.0), ('Si', 1.1)):
        page.click(f'[data-fk={k}]')
        assert f'{gap} eV, {round(1240 / gap)} nm' in label()


def test_the_family_tours_can_be_taken_in_any_order(open_page):
    """No family tour builds on another one or speaks as if the reader had been there."""
    page = open_page('')
    fam = page.evaluate("window.TOURS.filter(t=>t.th==='Families of elements')")
    names = {t['en'] for t in fam}
    for t in fam:
        assert not names & set(t['pre']), t['id']
        for s in t['steps']:
            assert not re.search(r'\b(we|you) (met|saw|have seen)\b|metals did\b|\bas in the \w+ group|told the halides', s['en']), t['id']
            assert not re.search(r'megismert|láttad|láttuk|ahogy az \w+ek is', s['hu']), t['id']


def test_the_figures_of_the_f_block(open_page):
    """The figures repeat the values of the page: electrons, states, radii, volumes, half-lives."""
    page = open_page('', width=1440, height=950)
    go = "f=>{const i=TOURS.findIndex(t=>t.id==='fblock');tourGo(i,TOURS[i].steps.findIndex(s=>s.fig===f))}"
    label = lambda: page.get_attribute('#tourF', 'aria-label')
    E = page.evaluate("[...TEST.E.slice(56,71),...TEST.E.slice(88,103)].map(e=>({s:e.s,m:e.mass,d:e.d,hl:e.hl,all:(e.oxA||[]).filter(v=>v>0),com:e.oxC}))")
    page.evaluate(go, 'fconf')
    page.wait_for_timeout(300)
    assert 'La 0 + 1; Ce 1 + 1; Pr 3 + 0' in label() and 'Gd 7 + 1' in label()
    page.click('[data-fk=A]')
    assert 'Th 0 + 2; Pa 2 + 1; U 3 + 1' in label()
    for fig, block in (('fstates', E[:15]), ('astates', E[15:])):
        page.evaluate(go, fig)
        page.wait_for_timeout(300)
        for e in block:
            rare = [v for v in e['all'] if v not in e['com']]
            want = f"{e['s']} " + ', '.join(f'+{v}' for v in e['com']) + (' (' + ', '.join(f'+{v}' for v in rare) + ')' if rare else '')
            assert re.search(re.escape(want) + '[;.]', label()), want
    page.evaluate(go, 'fradii')
    page.wait_for_timeout(300)
    assert 'La 103.2' in label() and 'Lu 86.1' in label()
    page.evaluate(go, 'fvol')
    page.wait_for_timeout(300)
    vol = {k: float(v) for k, v in re.findall(r'([A-Z][a-z]?) (\d+\.\d)', label())}
    for e in E:
        if e['s'] in vol:
            assert abs(vol[e['s']] - float(re.sub(r'[^\d.]', '', str(e['m']))) / e['d']) < .3, e['s']
    assert vol['Am'] > 1.4 * vol['Pu'] and len(vol) == 26
    page.evaluate(go, 'flife')
    page.wait_for_timeout(300)
    life = {k: float(a) * 10 ** int(b.replace('−', '-')) for k, a, b in re.findall(r'([A-Z][a-z]?) (\d\.\d)·10\^(−?\d+)', label())}
    assert len(life) == 15 and all(abs(life[e['s']] * 31557600 / e['hl'] - 1) < .06 for e in E[15:])


def test_the_figures_of_the_older_core_tours_on_atom_and_bond(open_page):
    """Charges cancel, every circle holds eight electrons, and in the drawings of carbon the neighbours are four and three."""
    page = open_page('', width=1440, height=950)
    go = "([t,f])=>{const i=TOURS.findIndex(x=>x.id===t);tourGo(i,TOURS[i].steps.findIndex(s=>s.fig===f))}"
    label = lambda: page.get_attribute('#tourF', 'aria-label')
    page.evaluate(go, ['atomhist', 'foil'])
    page.wait_for_timeout(300)
    assert 'thrown back' in label() and page.locator('#tourF path[stroke="#dc2626"]').count() == 1
    page.click('[data-fk=pud]')
    assert 'straight on' in label() and page.locator('#tourF path[stroke="#dc2626"]').count() == 0
    page.evaluate(go, ['ions', 'neutral'])
    page.wait_for_timeout(300)
    for k in ('NaCl', 'CaCl', 'NaO', 'AlO'):
        page.click(f'[data-fk={k}]')
        a, b, c, d = map(int, re.search(r'(\d) × \(\+(\d)\) \+ (\d) × \(−(\d)\) = 0', label()).groups())
        assert a * b == c * d
    page.evaluate(go, ['octet', 'multi'])
    page.wait_for_timeout(300)
    for k in ('O2', 'N2', 'CO2'):
        page.click(f'[data-fk={k}]')
        inside = page.evaluate("""()=>{const c=[...document.querySelectorAll('#tourF circle')].map(e=>['cx','cy','r'].map(a=>+e.getAttribute(a)));
          return c.filter(e=>e[2]>40).map(e=>c.filter(d=>d[2]===5&&Math.hypot(d[0]-e[0],d[1]-e[1])<e[2]).length)}""")
        assert inside and set(inside) == {8}, (k, inside)
    page.evaluate(go, ['bonds', 'slip'])
    page.wait_for_timeout(300)
    assert 'like charges face each other' in label()
    page.click('[data-fk=met]')
    assert 'still hold them together' in label()
    page.evaluate(go, ['forms', 'dgraph'])
    page.wait_for_timeout(300)
    assert page.locator('#tourF circle[fill="#ffd08a"]').count() == 4 + 3 and page.locator('#tourF path[stroke="#d97706"]').count() == 4 + 3


def test_the_figures_of_the_boron_group(open_page):
    page = open_page('', width=1440, height=950)
    go = "f=>{const i=TOURS.findIndex(t=>t.en.startsWith('The boron group'));tourGo(i,TOURS[i].steps.findIndex(s=>s.fig===f))}"
    label = lambda: page.get_attribute('#tourF', 'aria-label')
    page.evaluate(go, 'borontrend')
    page.wait_for_timeout(300)
    # the drawn values are those of the page
    want = page.evaluate("[5,13,31,49,81].map(z=>{const e=TEST.E[z-1];return[e.s,e.mp-273.15,e.d,e.ie]})")
    for k, i, tol in (('mp', 1, .6), ('d', 2, .011), ('ie', 3, 1)):
        page.click(f'[data-fk={k}]')
        for w in want:
            v = float(re.search(rf'\b{w[0]} (\d+(?:\.\d+)?)', label())[1])
            assert abs(v - w[i]) <= tol, (k, w, v)
    page.evaluate(go, 'sextet')
    page.wait_for_timeout(300)
    for k, n in (('BF3', ['6 e⁻']), ('NH3', ['8 e⁻']), ('Al2Cl6', ['8 e⁻', '8 e⁻'])):
        page.click(f'[data-fk={k}]')
        assert page.evaluate("[...document.querySelectorAll('#tourF text')].map(t=>t.textContent).filter(t=>t.includes('e⁻'))") == n, k
    page.evaluate(go, 'amphoter')
    page.wait_for_timeout(300)
    page.click('[data-fk=base]')
    assert 'Al(OH)₃ + OH⁻ → [Al(OH)₄]⁻' in label()
    page.click('[data-fk=acid]')
    assert 'Al(OH)₃ + 3 H⁺ → Al³⁺ + 3 H₂O' in label()
    page.evaluate(go, 'spectrum')
    page.wait_for_timeout(300)
    assert page.get_attribute('[data-fe=In]', 'aria-pressed') == 'true' and '451' in label()


def test_the_figures_of_the_carbon_group(open_page):
    page = open_page('', width=1440, height=950)
    go = "f=>{const i=TOURS.findIndex(t=>t.en.startsWith('The carbon group'));tourGo(i,TOURS[i].steps.findIndex(s=>s.fig===f))}"
    label = lambda: page.get_attribute('#tourF', 'aria-label')
    page.evaluate(go, 'carbontrend')
    page.wait_for_timeout(300)
    # the drawn values are those of the page
    want = page.evaluate("[6,14,32,50,82].map(z=>{const e=TEST.E[z-1];return[e.s,e.mp-273.15,e.d]})")
    for k, i, tol in (('mp', 1, .6), ('d', 2, .011)):
        page.click(f'[data-fk={k}]')
        for w in want:
            v = float(re.search(rf'\b{w[0]} (\d+(?:\.\d+)?)', label().replace(',', ''))[1])
            assert abs(v - w[i]) <= tol, (k, w, v)
    page.click('[data-fk=gap]')
    gap = {s: float(v) for s, v in re.findall(r'\b(C|Si|Ge|Sn) (\d+)', label())}
    # 1 eV is 96.485 kJ/mol
    assert all(abs(gap[s] - ev * 96.485) <= 5 for s, ev in (('C', 5.4), ('Si', 1.1), ('Ge', .7), ('Sn', 0))), gap
    assert 'Pb metal' in label()
    page.evaluate(go, 'carbonds')
    page.wait_for_timeout(300)
    assert 'C–C 346; C–O 358; Si–Si 222; Si–O 462' in label()
    page.evaluate(go, 'dioxides')
    page.wait_for_timeout(300)
    count = "t=>[...document.querySelectorAll('#tourF text')].filter(x=>x.textContent===t).length"
    page.click('[data-fk=C]')
    assert (page.evaluate(count, 'C'), page.evaluate(count, 'O')) == (6, 12)
    page.click('[data-fk=Si]')
    assert page.evaluate(count, 'Si') == 12 and 'four oxygen atoms' in label()
    page.evaluate(go, 'doping')
    page.wait_for_timeout(300)
    for k, n in (('pure', 12), ('P', 11), ('B', 11)):
        page.click(f'[data-fk={k}]')
        assert page.evaluate(count, 'Si') == n


def test_the_figures_of_the_nitrogen_group(open_page):
    page = open_page('', width=1440, height=950)
    go = "f=>{const i=TOURS.findIndex(t=>t.en.startsWith('The nitrogen group'));tourGo(i,TOURS[i].steps.findIndex(s=>s.fig===f))}"
    label = lambda: page.get_attribute('#tourF', 'aria-label').replace(',', '').replace('−', '-')
    page.evaluate(go, 'pnictrend')
    page.wait_for_timeout(300)
    # the drawn values are those of the page
    want = page.evaluate("[7,15,33,51,83].map(z=>{const e=TEST.E[z-1];return[e.s,e.mp-273.15,e.ie,e.d]})")
    for k, i, tol in (('mp', 1, .6), ('ie', 2, .6), ('d', 3, .011)):
        page.click(f'[data-fk={k}]')
        for w in want:
            v = float(re.search(rf'\b{w[0]} (-?\d+(?:\.\d+)?)', label())[1])
            assert abs(v - w[i]) <= tol, (k, w, v)
    page.evaluate(go, 'triple')
    page.wait_for_timeout(300)
    # one triple bond wins for nitrogen, three single bonds for phosphorus
    assert 'N≡N 942; 3 × N–N 501; P≡P 490; 3 × P–P 627' in label()
    page.evaluate(go, 'pnhydrides')
    page.wait_for_timeout(300)
    page.click('[data-fk=bp]')
    assert 'NH₃: -33 °C; PH₃: -88 °C; AsH₃: -62 °C; SbH₃: -17 °C' in label()
    page.click('[data-fk=ang]')
    assert page.evaluate("[...document.querySelectorAll('#tourF text')].filter(x=>x.textContent==='H').length") == 12
    page.evaluate(go, 'nitroroad')
    page.wait_for_timeout(300)
    assert 'N₂ 0; NH₃ -3; NO +2; NO₂ +4; HNO₃ +5' in label()
    for k, w in enumerate(('iron', 'platinum', 'by itself', 'nitric acid. The')):
        page.click(f'[data-fk="{k}"]')
        assert w in label()


def test_the_figures_of_the_outliers(open_page):
    """The numbers are those of the page, and what the text says of the outliers follows from them."""
    page = open_page('', width=1440, height=950)
    page.evaluate("()=>{window.go=f=>{const i=TOURS.findIndex(t=>t.id==='outliers');tourGo(i,TOURS[i].steps.findIndex(s=>s.fig===f))}}")
    label = lambda: page.get_attribute('#tourF', 'aria-label').replace(',', '')
    E = {e['s']: e for e in page.evaluate("TEST.E.map(e=>({s:e.s,m:parseFloat(String(e.mass).replace('[','')),d:e.d,vol:e.vol,mp:e.mp,bp:e.bp,tc:e.tc,rho:e.rho}))")}
    view = lambda: page.get_attribute('#modes button[data-m][aria-pressed=true]', 'data-m')
    # the room of an atom comes from the cell edges, never from the density: otherwise the explanation runs in a circle
    cells = (Path(__file__).parent.parent / 'lattice.js').read_text(encoding='utf8')
    edge = lambda s: [float(x) for x in re.search(rf'\b{s}:(\d\.\d+(?::\d\.\d+)?)', cells)[1].split(':')]
    room = {s: edge(s)[0] ** 3 / n for s, n in dict(Li=2, Na=2, K=2, Rb=2, Cs=2, Ca=4, Sr=4, Ba=2).items()}
    room.update({s: 3 ** .5 / 4 * edge(s)[0] ** 2 * edge(s)[1] for s in ('Be', 'Mg')})
    for fig, col in (('kjump', 'Li Na K Rb Cs'), ('cajump', 'Be Mg Ca Sr Ba')):
        page.evaluate('f=>go(f)', fig)
        page.wait_for_timeout(300)
        got = re.findall(r'(\w+) → (\w+): mass ×([\d.]+) room ×([\d.]+) density (\d+\.\d+) → (\d+\.\d+) calc\. (\d+\.\d+) → (\d+\.\d+)', label())
        assert [g[0] for g in got] + [got[-1][1]] == col.split()
        for a, b, m, v, d1, d2, c1, c2 in got:
            assert abs(float(m) - E[b]['m'] / E[a]['m']) < .006 and abs(float(v) - room[b] / room[a]) < .006, (a, b)
            assert abs(float(c1) / float(d1) - 1) < .03 and abs(float(c2) / float(d2) - 1) < .03, (a, b)
            assert abs(float(d1) - E[a]['d']) < .006 and abs(float(d2) - E[b]['d']) < .006
            assert (float(v) > float(m)) == (float(d2) < float(d1)) == ((a, b) in (('Na', 'K'), ('Be', 'Mg'), ('Mg', 'Ca')))
    for fig, n in (('lnout', 15), ('mnrow', 7), ('mncol', 21)):
        page.evaluate('f=>go(f)', fig)
        page.wait_for_timeout(300)
        for k in ('mp', 'bp', 'vol' if fig == 'lnout' else 'tc'):
            page.click(f'[data-fk={k}]')
            assert view() == k
            got = re.findall(r'\b([A-Z][a-z]?) (\d+(?:\.\d+)?)(?=[;.])', label())
            assert len(got) == n, (fig, k)
            for s, v in got:
                assert abs(float(v) - E[s][k]) <= (.06 if k == 'vol' else .6), (fig, k, s)
    dip = lambda k, a, b, c: E[b][k] < min(E[a][k], E[c][k])
    rows = (('Cr', 'Mn', 'Fe'), ('Mo', 'Tc', 'Ru'), ('W', 'Re', 'Os'))
    assert [dip('mp', *r) for r in rows] == [True, True, False] and [dip('bp', *r) for r in rows] == [True, False, False]
    assert all(dip('tc', *r) for r in rows)
    assert E['Mn']['rho'] == max(E[s]['rho'] for s in 'Sc Ti V Cr Mn Fe Co Ni Cu Zn'.split())
    page.evaluate("go('hgcause')")
    page.wait_for_timeout(300)
    for s in 'Cu Zn Ag Cd Au Hg'.split():
        assert abs(float(re.search(rf'\b{s} (\d+)', label())[1]) - E[s]['mp']) <= .6
    assert E['Hg']['mp'] + 160 < E['Cd']['mp']
    page.evaluate("go('boiltest')")
    page.wait_for_timeout(300)
    for k in ('13', '2'):
        page.click(f'[data-fk="{k}"]')
        got = re.findall(r'([A-Z][a-z]?) (\d+) – (\d+)', label())
        assert len(got) == (4 if k == '13' else 5)
        for s, m, b in got:
            assert abs(int(m) - E[s]['mp']) <= .6 and abs(int(b) - E[s]['bp']) <= .6, s
    assert E['Al']['bp'] > E['Ga']['bp'] > E['In']['bp']


def test_the_table_follows_the_buttons_of_a_trend_figure(open_page):
    page = open_page('', width=1440, height=950)
    view = lambda: page.get_attribute('#modes button[data-m][aria-pressed=true]', 'data-m')
    lit = lambda: page.evaluate("[...document.querySelectorAll('#pt .tile')].flatMap((t,i)=>t.classList.contains('dim')?[]:[TEST.E[i].s])")
    figs = {'alktrend': ('Li Na K Rb Cs', 'ie'), 'earthtrend': ('Be Mg Ca Sr Ba', 'ie'), 'borontrend': ('B Al Ga In Tl', 'ie'),
            'carbontrend': ('C Si Ge Sn Pb', 'gap'), 'pnictrend': ('N P As Sb Bi', 'ie')}
    for fig, (group, third) in figs.items():
        page.evaluate("f=>{const i=TOURS.findIndex(t=>t.steps.some(s=>s.fig===f));tourGo(i,TOURS[i].steps.findIndex(s=>s.fig===f))}", fig)
        page.wait_for_timeout(300)
        assert (view(), lit()) == ('mp', group.split()), fig
        for k, v in (('d', 'dens'), (third, {'ie': 'ie', 'gap': 'cond'}[third]), ('d', 'dens')):
            page.click(f'[data-fk={k}]')
            assert (view(), lit()) == (v, group.split()), (fig, k)
            assert page.evaluate("document.activeElement.dataset.fk") == k
        # coming back to the step, the table shows the button that is still pressed
        page.click('#tourN')
        page.wait_for_timeout(300)
        assert len(lit()) != 5 or 'only=' in page.evaluate('location.hash'), fig
        page.click('#tourP')
        page.wait_for_timeout(300)
        assert (view(), lit()) == ('dens', group.split()), fig
    # closing the tour gives the whole table back
    page.click('#tourX')
    assert len(lit()) == 118


def test_the_figures_of_the_noble_gases(open_page):
    page = open_page('', width=1440, height=950)
    go = "f=>{const i=TOURS.findIndex(t=>t.en.startsWith('The noble gases'));tourGo(i,TOURS[i].steps.findIndex(s=>s.fig===f))}"
    label = lambda: page.get_attribute('#tourF', 'aria-label').replace(',', '')
    view = lambda: page.get_attribute('#modes button[data-m][aria-pressed=true]', 'data-m')
    page.evaluate(go, 'nobletrend')
    page.wait_for_timeout(300)
    # the drawn values are those of the page, and the table follows the button
    want = page.evaluate("[2,10,18,36,54,86].map(z=>{const e=TEST.E[z-1];return[e.s,e.bp,e.ie,e.d*1000]})")
    for k, v, i, tol in (('bp', 'bp', 1, .6), ('ie', 'ie', 2, .6), ('d', 'dens', 3, .006)):
        page.click(f'[data-fk={k}]')
        assert view() == v
        for w in want:
            x = float(re.search(rf'\b{w[0]} (\d+(?:\.\d+)?)', label())[1])
            assert abs(x - w[i]) <= tol, (k, w, x)
    page.evaluate(go, 'rayleigh')
    page.wait_for_timeout(300)
    assert '1.2505 g' in label() and '1.2572 g' in label()
    page.evaluate(go, 'nobletube')
    page.wait_for_timeout(300)
    for k in ('He', 'Ne', 'Ar', 'Kr', 'Xe'):
        page.click(f'[data-fk={k}]')
        assert page.evaluate("k=>document.querySelectorAll('#tourF svg path').length===QDATA.S[k].length+1", k), k
    page.evaluate(go, 'noblecomp')
    page.wait_for_timeout(300)
    assert 'Ne 2081: none' in label() and 'Kr 1351: KrF₂' in label()


def test_films_of_experiments_stand_under_their_step(open_page):
    for lang in ('en', 'hu'):
        page = open_page('', lang)
        ids = []
        for i, t in enumerate(page.evaluate('window.TOURS')):
            for k, s in enumerate(t['steps']):
                if not s.get('vid'):
                    continue
                page.evaluate('([i,k])=>tourGo(i,k)', [i, k])
                got = page.evaluate("[...document.querySelectorAll('#tour .vd0')].map(p=>[p.querySelector('a').href,p.querySelector('a').target,p.textContent])")
                assert len(got) == len(s['vid'])
                for v, (href, target, text) in zip(s['vid'], got):
                    assert re.fullmatch(r'[\w-]{11}', v['id']) and href == 'https://www.youtube.com/watch?v=' + v['id'] and target == '_blank'
                    assert v[lang] in text and f"{v['by']}, {v['y']}" in text
                    assert (('not for home' if lang == 'en' else 'otthon tilos') in text) == bool(v.get('no'))
                    ids.append(v['id'])
        # the tin film stands in two tours: the carbon group and the forms of an element
        assert len(set(ids)) == 18 and sorted(ids) == sorted([*set(ids), 'vVtCPw7RsW4']), ids
        page.evaluate('tourGo(0,0)')
        assert page.locator('#tour .vd0').count() == 0


def test_statements_corrected_after_the_review_of_december_2026(open_page):
    T = {t['en']: t for t in open_page('', 'en').evaluate('window.TOURS')}
    text = lambda name, k: T[name]['steps'][k - 1]['en']
    # the warning comes before the first test of an unknown metal, and nobody is told to scratch it
    metal = T['How do we recognise an element?']['steps']
    assert 'Never touch' in metal[0]['en'] and 'soha ne fogj' in metal[0]['hu']
    assert not any('Scratch it' in s['en'] or 'Karcold' in s['hu'] for s in metal)
    assert 'smallest box' not in text('How are the atoms of a crystal arranged?', 1)
    assert 'react with the water first' in text('Who gives, who takes: the activity series', 2)
    assert 'always the cathode' not in text('Redox potentials and the galvanic cell', 4)
    assert 'all known nuclei' not in text('Decay chains', 3)
    assert 'only with fluoride' not in text('Complexes', 4)
    assert '283 ± 11 K' in text('How sure are we? Uncertainty in the data', 10)
    # three terms, five levels, as in the data of the page
    page = open_page('#carbon&view=exc&level=expert', 'en')
    C = page.evaluate('window.QDATA.L.C')
    ground = [x for x in C if x[0].endswith('2p2') and x[1] in ('3P', '1D', '1S')]
    assert len(ground) == 3 and sum(len(x[2]) for x in ground) == 5
    assert abs(max(e for _, e in next(x for x in ground if x[1] == '3P')[2]) - 0.0054) < 0.0002
    assert 'make five levels' in text('Spectra and energy levels', 4)


def test_the_figures_of_the_starter_tours_on_substances_and_reactions(open_page):
    page = open_page('', width=1440, height=950)
    go = "f=>{const i=TOURS.findIndex(t=>t.steps.some(s=>s.fig===f));tourGo(i,TOURS[i].steps.findIndex(s=>s.fig===f))}"
    label = lambda: page.get_attribute('#tourF', 'aria-label')
    # the riddle gives nothing away: no button, no crystals
    page.evaluate(go, 'dropswet')
    page.wait_for_timeout(300)
    assert 'look alike' in label() and page.locator('[data-fk]').count() == 0
    page.evaluate(go, 'drops')
    page.wait_for_timeout(300)
    assert 'Dish A is empty' in label()
    page.click('[data-fk=wet]')
    assert 'look alike' in label()
    # the atoms drawn are the atoms counted, and only the balanced equation keeps both the atoms and the formula
    page.evaluate(go, 'balance')
    page.wait_for_timeout(300)
    for k, mg, o in (('try', (1, 1), (2, 1)), ('bad', (1, 1), (2, 2)), ('good', (2, 2), (2, 2))):
        page.click(f'[data-fk={k}]')
        drawn = page.evaluate("[...document.querySelectorAll('#tourF circle')].map(c=>[c.nextElementSibling.textContent,+c.getAttribute('cx')<180])")
        for sym, n in (('Mg', mg), ('O', o)):
            assert (drawn.count([sym, True]), drawn.count([sym, False])) == n, (k, sym)
            assert f"{sym}: {n[0]} {'=' if n[0] == n[1] else '≠'} {n[1]}" in label()
    # the masses follow from the atomic masses of the page
    page.evaluate(go, 'masses')
    page.wait_for_timeout(300)
    m = page.evaluate("Object.fromEntries(['Mg','O','Ca','C'].map(s=>[s,parseFloat(TEST.E.find(e=>e.s===s).mass)]))")
    oxygen, lime = 2.4 * m['O'] / m['Mg'], 10 * (m['Ca'] + m['O']) / (m['Ca'] + m['C'] + 3 * m['O'])
    for v in (f'Mg 2.4 g + O₂ {oxygen:.1f} g', f'MgO {2.4 + oxygen:.1f} g', f'CaO {lime:.1f} g + CO₂ {10 - lime:.1f} g'):
        assert v in label(), v
    page.click('[data-fk=solid]')
    assert 'CO₂' not in label() and 'O₂ 1.6' not in label()


def test_the_figures_of_the_first_starter_tours(open_page):
    page = open_page('', width=1440, height=950)
    go = "f=>{const i=TOURS.findIndex(t=>t.steps.some(s=>s.fig===f));tourGo(i,TOURS[i].steps.findIndex(s=>s.fig===f))}"
    label = lambda: page.get_attribute('#tourF', 'aria-label')
    show = lambda f: (page.evaluate(go, f), page.wait_for_timeout(300))
    dots = lambda c: page.locator(f'#tourF circle[fill="{c}"]').count()
    show('states')
    assert 'Solid' in label() and page.locator('#tourF circle').count() == 35
    show('isotopes')
    assert dots('#ff9d8f') == 18 and dots('#c3c8d0') == 6 + 7 + 8
    assert 'carbon-14: 6 protons, 8 neutrons, only a trace, radioactive' in label()
    # as many electrons are drawn as are counted, and none is lost on the way
    show('giving')
    assert (dots('#1d4ed8'), dots('#b45309')) == (11, 17) and 'Na: 11 protons, 11 electrons' in label()
    page.click('[data-fk=after]')
    assert (dots('#1d4ed8'), dots('#b45309')) == (11, 17)
    assert 'Na⁺: 11 protons, 10 electrons' in label() and 'Cl⁻: 17 protons, 18 electrons' in label()
    show('sharing')
    assert page.locator('#tourF circle[fill="#1d4ed8"][stroke="#fff"]').count() == 2 and page.locator('#tourF circle[fill="#b45309"][stroke="#fff"]').count() == 8
    show('pooling')
    for k in ('rest', 'bent'):
        page.click(f'[data-fk={k}]')
        ions, free = (page.evaluate("c=>[...document.querySelectorAll(`#tourF circle[fill='${c}']`)].map(e=>[+e.getAttribute('cx'),+e.getAttribute('cy')])", c) for c in ('#f0a868', '#1d4ed8'))
        assert len(ions) == len(free) == 18
        assert min(((a - c) ** 2 + (b - d) ** 2) ** .5 for a, b in ions for c, d in free) > 15, k
    show('hundred')
    kg = {k: int(v) for k, v in re.findall(r'(\w+) (\d+)', label().split('100 atoms')[0].split(':')[1])}
    atoms = {k: int(v) for k, v in re.findall(r'(\w+) (\d+)', label().split('100 atoms')[1])}
    assert sum(kg.values()) == sum(atoms.values()) == 100
    m = page.evaluate("Object.fromEntries([['oxygen','O'],['carbon','C'],['hydrogen','H'],['nitrogen','N']].map(([n,s])=>[n,parseFloat(TEST.E.find(e=>e.s===s).mass)]))")
    n = {k: kg[k] / m[k] for k in m}
    for k in m:
        assert abs(100 * n[k] / sum(n.values()) - atoms[k]) < 0.8, k
    assert f"about {atoms['hydrogen']} of every 100 atoms" in page.inner_text('#tour')


MAP = "TOURMAPUI({tr:x=>x,esc:x=>x,lang:()=>'en',level:()=>1,LV:[]})"


def test_the_map_of_the_tours_holds_together(open_page):
    """Every tour has a place, links lead rightwards and from lower levels to higher ones, nothing is said twice."""
    page = open_page('')
    tours, m = page.evaluate('TOURS.map(t=>({id:t.id,lv:t.lv,pre:t.pre.map(n=>TOURS.find(x=>x.en===n).id)}))'), page.evaluate('TOURMAP')
    nodes = {t['id']: t for t in tours} | {p['id']: p for p in m['plan']}
    assert len(nodes) == len(tours) + len(m['plan']) and set(nodes) == set(m['at'])
    place = [tuple(v) for v in m['at'].values()]
    assert len(set(place)) == len(place)
    rows = {t[0]: t[4] for t in m['threads']}
    anc = {}

    def up(k):
        if k not in anc:
            anc[k] = set(nodes[k]['pre']).union(*[up(p) for p in nodes[k]['pre']])
        return anc[k]
    for k, n in nodes.items():
        thread, row, col = m['at'][k]
        assert row <= rows[thread] - .8 and m['cols'][n['lv'] - 1] <= col < m['cols'][n['lv']], k
        for p in n['pre']:
            assert m['at'][p][2] < col and nodes[p]['lv'] <= n['lv'], (k, p)
            assert not any(p in up(q) for q in n['pre'] if q != p), f'{k}: {p} is already behind another one'
    seen = set()
    for a, b in m['rel']:
        assert a in nodes and b in nodes and a not in up(b) and b not in up(a), (a, b)
        assert frozenset((a, b)) not in seen
        seen.add(frozenset((a, b)))
    # the families stand side by side: none needs another
    for k in m['box']:
        assert not up(k) & set(m['box'])
        assert k == 'nobles' or set(m['gates']) <= up(k)


def test_what_follows_a_tour_comes_from_the_map(open_page):
    page = open_page('')
    got = page.evaluate(f"(M=>TOURS.map((t,i)=>[t.id,M.next(i).map(k=>TOURS[k].id),[...M.anc(t.id)]]))({MAP})")
    pre = dict(page.evaluate('TOURS.map(t=>[t.id,t.pre.map(n=>TOURS.find(x=>x.en===n).id)])'))
    lv = dict(page.evaluate('TOURS.map(t=>[t.id,t.lv])'))
    for k, nxt, behind in got:
        assert len(nxt) == len(set(nxt)) == 3, k
        for n in nxt:
            assert n not in behind and n != k, (k, n)
            assert all(p in behind or p == k or lv[p] < lv[k] for p in pre[n]), (k, n)


def test_no_line_of_the_map_seems_to_start_from_a_tour_it_only_passes(open_page):
    page = open_page('', 'hu', width=1440, height=950)
    page.click('#tourB')
    page.click('#tourMap')
    bad = page.evaluate("""()=>{const w=document.querySelector('.tkw'),N=[...w.querySelectorAll('.tkn')].map(b=>[b.dataset.n,b.offsetLeft,b.offsetTop,b.offsetWidth,b.offsetHeight]),o=[];
      w.querySelectorAll('path.s').forEach(q=>{const{a,b}=q.dataset,L=q.getTotalLength(),h={};if(b==='box')return;
        for(let s=0;s<=L;s+=3){const c=q.getPointAtLength(s);N.forEach(([k,x,y,W,H])=>{if(k!==a&&k!==b&&c.x>x+2&&c.x<x+W-2&&c.y>y+2&&c.y<y+H-2)h[k]=(h[k]||0)+3})}
        for(const k in h)if(h[k]>60)o.push([a,b,k,h[k]])});return o}""")
    assert not bad, bad


def test_the_map_opens_shows_the_way_and_remembers(open_page):
    page = open_page('', 'hu', width=1440, height=950)
    page.click('#tourB')
    page.click('#tourMap')
    assert page.is_visible('#tmap') and page.locator('.tkn').count() == page.evaluate('TOURS.length+TOURMAP.plan.length')
    page.click('.tkn[data-n=join]')
    assert 'Milyen az atom?' in page.inner_text('.tkf')
    assert page.evaluate("[...document.querySelectorAll('.tkn.on')].map(b=>b.dataset.n).sort()") == ['atom', 'join', 'read']
    page.click('#tmD')
    assert page.evaluate("localStorage.getItem('pt-tours')") == '["join"]' and page.locator('.tkn.done').count() == 1
    page.click('.tkn[data-n=read]')
    page.click('#tmG')
    page.wait_for_selector('#tmap', state='detached')  # the window leaves a moment after it is closed
    assert 'Hogyan olvasd' in page.inner_text('#tourH')
    # a tour read to its end counts as done
    n = page.evaluate('TOURS[0].steps.length')
    page.evaluate(f'tourGo(0,{n})')
    assert set(page.evaluate("JSON.parse(localStorage.getItem('pt-tours'))")) == {'join', 'read'}
    page.click('#tourMap')
    assert page.get_attribute('.tkn[data-n=read]', 'aria-pressed') == 'true'
    page.keyboard.press('Escape')
    page.wait_for_selector('#tmap', state='detached')  # the window leaves a moment after it is closed
    assert page.evaluate("document.activeElement.id") == 'tourMap'


def test_the_map_on_a_phone_is_a_list(open_page):
    page = open_page('', width=390, height=800)
    page.click('#tourB')
    page.click('#tourMap')
    page.click('[data-th=react]')
    assert not page.query_selector('.tkw') and page.locator('.tkn').count() == 9
    page.click('.tkn[data-n=redox]')
    page.click('.tkf .tkc[data-n=ions]')
    assert page.get_attribute('[data-th=bond]', 'aria-pressed') == 'true' and page.get_attribute('.tkn[data-n=ions]', 'aria-pressed') == 'true'
    assert page.evaluate('document.getElementById("tmap").scrollWidth<=innerWidth')


def test_the_live_page_does_not_show_planned_tours(open_page):
    """The preview and a local copy show the planned tours, the live address does not."""
    import pathlib
    root = pathlib.Path(__file__).resolve().parent.parent
    page = open_page('')
    page.route('https://elementography.pages.dev/**', lambda r: r.fulfill(path=root / (r.request.url.split('pages.dev/')[1].split('?')[0].split('#')[0] or 'index.html')))
    page.goto('https://elementography.pages.dev/')
    page.click('#tourB')
    page.click('#tourMap')
    assert page.locator('.tkn').count() == page.evaluate('TOURS.length') and page.locator('.tkn.plan').count() == 0


def test_a_family_tour_opens_with_its_elements_lit(open_page):
    page = open_page('', width=1440, height=950)
    lit = lambda: page.evaluate("[...document.querySelectorAll('#pt .tile')].flatMap((t,i)=>t.classList.contains('dim')?[]:[TEST.E[i].s])")
    first = {'hydrogen': 'H Li F Na Cl', 'halogens': 'F Cl Br I At Ts', 'oxygens': 'O S Se Te Po Lv', 'alkali': 'Li Na K Rb Cs Fr',
             'alkearth': 'Be Mg Ca Sr Ba Ra', 'borons': 'B Al Ga In Tl Nh', 'carbons': 'C Si Ge Sn Pb Fl', 'nitrogens': 'N P As Sb Bi Mc',
             'nobles': 'He Ne Ar Kr Xe Rn Og', 'dmetals': 'Sc Ti V Cr Mn Fe Co Ni Cu Zn'}
    assert set(page.evaluate("TOURS.filter(t=>t.th==='Families of elements').map(t=>t.id)")) == set(first)
    go = lambda i: (page.evaluate("i=>tourGo(TOURS.findIndex(t=>t.id===i),0)", i), page.wait_for_timeout(300))
    for i, group in first.items():
        go(i)
        assert lit() == group.split(), i
    go('fblock')
    assert page.evaluate("[...document.querySelectorAll('#pt .tile')].flatMap((t,i)=>t.classList.contains('dim')?[]:[i+1])") == [*range(57, 72), *range(89, 104)]
    # a category picked by the reader wins, the next step and the closed tour give the table back
    go('oxygens')
    page.click('#key [data-c=h]')
    assert lit() == 'F Cl Br I At Ts'.split()
    page.click('#key [data-c=h]')
    assert lit() == 'O S Se Te Po Lv'.split()
    page.click('#tourN')
    page.wait_for_timeout(300)
    assert len(lit()) == 118
    page.click('#tourP')
    page.wait_for_timeout(300)
    assert len(lit()) == 6
    page.click('#tourX')
    assert len(lit()) == 118


def test_on_a_phone_the_lit_family_stands_above_the_card(open_page):
    page = open_page('', width=390, height=800)
    for i in ('halogens', 'nobles', 'alkali', 'alkearth', 'oxygens', 'borons', 'carbons', 'nitrogens'):
        page.evaluate("i=>tourGo(TOURS.findIndex(t=>t.id===i),0)", i)
        page.wait_for_timeout(400)
        page.wait_for_function("""()=>{const c=document.getElementById('tour').getBoundingClientRect(),
          L=[...document.querySelectorAll('#pt .tile:not(.dim)')].map(t=>t.getBoundingClientRect());
          return L.length>5&&L.length<8&&L.every(r=>r.top>=0&&r.bottom<=c.top&&r.left>=0&&r.right<=innerWidth)}""", timeout=3000)


def test_statements_corrected_after_the_second_review(open_page):
    page = open_page('')
    T = {t['id']: t for t in page.evaluate('window.TOURS')}
    text = lambda i, k: T[i]['steps'][k - 1]['en']
    # 3d lies below 4s in the neutral atom of iron, as in the orbitals of the page
    O = page.evaluate('QDATA.O[26]')
    assert O['3d']['e'][1] < O['4s']['e'][0] and 'In the neutral atom 3d already lies lower' in text('halffull', 3)
    # the converted Mulliken value follows from the formula of its source
    assert abs(0.187 * (13.598 + 0.754) + 0.17 - 2.85) < 0.01 and '2.85' in text('uncertain', 7)
    # the peak of the contraction in rows 6 and 7
    shrink = lambda z, k: page.evaluate('([z,k])=>{const o=QDATA.O[z][k];return 100*(1-o.r[0]/o.n)}', [z, k])
    assert max(range(72, 87), key=lambda z: shrink(z, '6s')) == 79 and max(range(104, 119), key=lambda z: shrink(z, '7s')) == 112
    assert [round(shrink(z, '6s')) for z in (72, 79, 86)] == [8, 14, 11]
    assert 'Graphite lies between 1 and 2' in text('ident', 3) and 'as you saw' not in text('metals', 3)
    assert 'filled inner shells' in T['magnets']['qs'][0]['a']['en']
    # every number in a text has its source, and every source its number
    import re
    for t in T.values():
        for k, s in enumerate(t['steps'], 1):
            for L in ('en', 'hu'):
                used = {int(n) for g in re.findall(r'\[(\d+(?:,\d+)*)\]', s[L]) for n in g.split(',')}
                assert used == set(range(1, len(s.get('src', [])) + 1)), (t['id'], k, L)


def test_the_figures_of_wrong_for_good_reasons(open_page):
    page = open_page('', width=1440, height=950)
    label = lambda: page.get_attribute('#tourF', 'aria-label')
    go = lambda f: (page.evaluate("f=>{const i=TOURS.findIndex(t=>t.id==='wrong');tourGo(i,TOURS[i].steps.findIndex(s=>s.fig===f))}", f), page.wait_for_timeout(300))
    go('flog')
    assert 'phlogiston leaves' in label()
    page.click('[data-fk=O]')
    assert 'oxygen joins' in label()
    # the powder weighs what the atomic masses say
    m = page.evaluate("Object.fromEntries(['Mg','O'].map(s=>[s,parseFloat(TEST.E.find(e=>e.s===s).mass)]))")
    assert abs(2.4 * (m['Mg'] + m['O']) / m['Mg'] - 4.0) < .05
    go('nebul')
    assert '588' in label()
    he = page.evaluate('QDATA.S.He.map(x=>x[0])')
    assert all(any(abs(w - x) < .1 for x in he) for w in (667.8, 587.6, 501.6, 492.2))
    page.click('[data-fk=Nb]')
    assert '501, 496' in label()
    go('oldtable')
    assert 'U under W' in label()
    page.click('[data-fk=new]')
    assert 'Ac to Lr' in label()
    # the same figure stands in the tour on the f block
    assert page.evaluate("TOURS.find(t=>t.id==='fblock').steps[7].fig") == 'oldtable'


def test_the_figures_of_the_older_core_tours_on_reactions(open_page):
    page = open_page('', width=1440, height=950)
    go = lambda t, f: (page.evaluate("([t,f])=>{const i=TOURS.findIndex(x=>x.id===t);tourGo(i,TOURS[i].steps.findIndex(s=>s.fig===f))}", [t, f]), page.wait_for_timeout(300))
    label = lambda: page.get_attribute('#tourF', 'aria-label')
    # the dots drawn are the electrons counted, none is lost, and the oxidation states add up to zero
    go('oxstates', 'pairs')
    for k, want in {'H2O': [1, -2, 1], 'SO2': [-2, 4, -2], 'H2O2': [1, -1, -1, 1]}.items():
        page.click(f'[data-fk={k}]')
        rows = re.findall(r'[HOS] (\d) → (\d), ([+−]?\d)', label())
        assert [int(o.replace('−', '-')) for _, _, o in rows] == want and sum(want) == 0
        assert sum(int(b) for b, _, _ in rows) == sum(int(n) for _, n, _ in rows) == page.locator('#tourF circle[r="4.5"]').count()
    go('acids', 'proton')
    n = lambda: page.locator('#tourF circle[r="12"]').count()
    assert 'H₃O⁺' in label() and n() == 3 + 3
    page.click('[data-fk=NH3]')
    assert 'NH₄⁺' in label() and n() == 5 + 5
    go('acids', 'phscale')
    assert 'pH 2' in label() and '100\u00a0000' in label()
    page.click('[data-fk=ammonia]')
    assert 'pH 11' in label() and 'fewer' in label()
    go('activity', 'zincstrip')
    for k, w in (('b', 'red-brown'), ('e', 'two electrons')):
        page.click(f'[data-fk={k}]')
        assert w in label()
    go('activity', 'scratch')
    assert 'iron is intact' in label()
    page.click('[data-fk=Sn]')
    assert 'pit forms' in label()
    go('redox', 'displace')
    assert 'potassium' in label()


def test_the_figures_of_the_core_tours_on_amounts_light_nuclei_and_history(open_page):
    page = open_page('', width=1440, height=950)
    go = lambda t, f: (page.evaluate("([t,f])=>{const i=TOURS.findIndex(x=>x.id===t);tourGo(i,TOURS[i].steps.findIndex(s=>s.fig===f))}", [t, f]), page.wait_for_timeout(300))
    label = lambda: page.get_attribute('#tourF', 'aria-label')
    pick = lambda k: page.click(f'[data-fk="{k}"]')
    go('mole', 'molvol')
    assert '7.1 cm³' in label() and '18.1 cm³' in label() and '23.8 cm³' in label() and '24 l' not in label()
    pick('gas')
    assert '24 l' in label()
    go('colours', 'cuband')
    assert 'Red and part of the orange' in label()
    pick('Na')
    assert 'unchanged' in label()
    # as many nuclei are drawn as the label says, never more than before
    go('isotopes', 'hundredn')
    left = []
    for k in range(5):
        pick(k)
        left.append(page.locator('#tourF circle[r="6.4"]').count())
        assert label().startswith(f'{left[-1]} of 100') and left[-1] + page.locator('#tourF circle[r="5.8"]').count() == 100
    assert left[0] == 100 and left == sorted(left, reverse=True) and all(abs(n - 100 / 2 ** t) < 12 for t, n in enumerate(left))
    # protons and neutrons add up on both sides of the arrow
    go('isotopes', 'decays')
    n = lambda k: page.locator(f'#tourF [data-n={k}]').count()
    assert (n('p'), n('n')) == (92 * 2, 146 * 2)
    pick('b')
    assert (n('p'), n('n')) == (6 + 7, 8 + 7)
    # four particles in every full box
    go('tablehist', 'avogadro')
    atoms = lambda: (page.locator('#tourF circle[r="6.5"]').count(), page.locator('#tourF circle[r="8.5"]').count())
    assert atoms() == (16 + 16, 8 + 8)
    pick('one')
    assert atoms() == (8 + 8, 4 + 4)
    go('tablehist', 'ekasil')
    assert '72 → 72.63' in label() and '5.5 → 5.32' in label()
    pick('Al')
    assert '68 → 69.72' in label() and 'Ga₂O₃' in label()


def test_the_cell_figure_uses_the_potentials_of_the_page(open_page):
    page = open_page('', width=1440, height=950)
    page.evaluate("()=>{const i=TOURS.findIndex(x=>x.id==='redox');tourGo(i,TOURS[i].steps.findIndex(s=>s.fig==='gcell'))}")
    page.wait_for_timeout(300)
    e = page.evaluate("Object.fromEntries(TEST.E.map(e=>[e.s,e.E0]))")
    for k, (an, ca) in {'ZnCu': ('Zn', 'Cu'), 'CuAg': ('Cu', 'Ag')}.items():
        page.click(f'[data-fk={k}]')
        label = page.get_attribute('#tourF', 'aria-label')
        assert f'{e[ca] - e[an]:.2f} V' in label and f'anode: {an}' in label and f'cathode: {ca}' in label
    # what the texts of the two redox tours say about potentials follows from the values of the page
    text = page.evaluate("Object.fromEntries(['redox','potential'].map(k=>[k,TOURS.find(t=>t.id===k).steps.map(s=>s.en).join(' ')]))")
    for s in ('Cl', 'Br', 'I'):
        assert f"+{e[s]:.2f} V" in text['redox'], s
    assert abs(e['Cu'] - 0.0592 / 2 - 0.31) < .005 and abs(-0.0592 * 7 + 0.41) < .005 and abs(1.23 - 0.0592 * 7 - 0.82) < .005
    assert '+0.31 V' in text['potential'] and '−0.41 V' in text['potential'] and '+0.82 V' in text['potential']


def test_the_figures_of_the_advanced_tours(open_page):
    page = open_page('#view=cat&level=higher', width=1440, height=950)
    go = lambda t, f: (page.evaluate("([t,f])=>{const i=TOURS.findIndex(x=>x.id===t);tourGo(i,TOURS[i].steps.findIndex(s=>s.fig===f))}", [t, f]), page.wait_for_timeout(300))
    label = lambda: page.get_attribute('#tourF', 'aria-label')
    pick = lambda k: page.click(f'[data-fk="{k}"]')
    go('crystals', 'stackabc')
    assert 'order ABC' in label()
    go('crystals', 'stackab')
    assert 'order ABAB' in label()
    go('forces', 'shapes')
    assert all(x in label() for x in ('CH₄: 109.5°', 'NH₃: 107°', 'H₂O: 104.5°', 'CO₂: 180°'))
    go('forces', 'dipoles')
    assert 'H₂O: the pulls of the bonds add up' in label() and 'CO₂: the pulls of the bonds cancel' in label()
    # the same molecules in both; every one inside its box; the volumes follow from the densities
    go('forces', 'icewater')
    for k in ('ice', 'liq'):
        pick(k)
        assert page.locator('#tourF .wo').count() == 40 and page.locator('#tourF .hb').count() > 40
    assert abs(1 / .917 - 1.09) < .005 and '1.09 cm³' in label()
    go('magnets', 'morder')
    assert 'cancel' in label() and page.locator('#tourF .ma').count() == 40
    # the table takes the temperature of the button, also when the step is opened again
    go('magnets', 'mheat')
    t = lambda: page.evaluate("+document.getElementById('t').value")
    gd = lambda: page.inner_text('#pt .tile[data-z="64"] .v')
    assert t() == 100 and 'ferro' in gd()
    pick('280')
    assert t() == 280 and 'ferro' in gd() and 'antiferro' not in gd()
    pick('320')
    assert t() == 320 and 'para' in gd() and 'cancel' in label()
    go('magnets', 'morder')
    go('magnets', 'mheat')
    assert t() == 320 and '47 °C' in label()
    go('ioncolours', 'dsplit')
    assert 'Cu²⁺' in label() and 'looks blue' in label()
    go('ioncolours', 'dsplit2')
    assert 'absorbs green; looks pink' in label()
    pick('Coc')
    assert 'three above, small gap' in label() and 'looks blue' in label()


def test_the_uranium_chain_follows_the_isotope_data(open_page):
    import pathlib
    import re
    raw = (pathlib.Path(__file__).resolve().parent.parent / 'isotopes.js').read_text(encoding='utf-8')
    rows = raw[raw.index('`') + 1:raw.rindex('`')].split('\n')
    sym = {82: 'Pb', 83: 'Bi', 84: 'Po', 86: 'Rn', 88: 'Ra', 90: 'Th', 91: 'Pa', 92: 'U'}
    unit = {'billion years': 3.15576e16, 'years': 3.15576e7, 'days': 86400, 'minutes': 60, 'thousandths of a second': .001}
    page = open_page('#view=cat&level=higher', width=1440, height=950)
    page.evaluate("()=>{const i=TOURS.findIndex(x=>x.id==='chains');tourGo(i,TOURS[i].steps.findIndex(s=>s.fig==='uchain'))}")
    page.wait_for_timeout(300)
    z, a, n = 92, 238, [0, 0]
    for k in range(14):
        label = page.get_attribute('#tourF', 'aria-label').translate(str.maketrans('⁰¹²³⁴⁵⁶⁷⁸⁹', '0123456789'))
        m = re.match(r'(\d+)(\w+), (α|β⁻), half-life: ([\d.,\s]+) ([a-z ]+)\. α: (\d), β⁻: (\d)\.', label)
        assert m and int(m[1]) == a and m[2] == sym[z] and [int(m[6]), int(m[7])] == n, label
        d = next(x for x in rows[z - 1].split() if x.startswith(f'{a}:'))
        sec, kind = re.match(r'\d+:([\d.e+-]+)([a-z])', d).groups()
        assert kind == ('a' if m[3] == 'α' else 'b'), d
        if (z, a) == (91, 234):
            assert '6.7 hours' in page.inner_text('#tour') and abs(float(sec) / 3600 - 6.7) < .05
        else:
            assert abs(float(re.sub(r'[,\s]', '', m[4])) * unit[m[5]] / float(sec) - 1) < .03, label
        z, a = (z - 2, a - 4) if kind == 'a' else (z + 1, a)
        n[0 if kind == 'a' else 1] += 1
        page.click('[data-fk=next]')
    assert (z, a, n) == (82, 206, [8, 6]) and 'stable' in page.get_attribute('#tourF', 'aria-label')


def test_the_second_figures_of_the_advanced_tours(open_page):
    import math
    page = open_page('#view=cat&level=higher', width=1440, height=950)
    go = lambda t, f: (page.evaluate("([t,f])=>{const i=TOURS.findIndex(x=>x.id===t);tourGo(i,TOURS[i].steps.findIndex(s=>s.fig===f))}", [t, f]), page.wait_for_timeout(300))
    label = lambda: page.get_attribute('#tourF', 'aria-label')
    # the visible share follows from Planck's law, and the table takes the temperature
    go('light', 'planck')
    for t in (1000, 1500, 2700, 5772):
        page.click(f'[data-fk="{t}"]')
        assert page.evaluate("+document.getElementById('t').value") == t
        v = sum(1 / ((l + .5) ** 5 * (math.exp(14387769 / ((l + .5) * t)) - 1)) for l in range(380, 780))
        whole = sum(5 / ((l + 2.5) ** 5 * (math.exp(min(700, 14387769 / ((l + 2.5) * t))) - 1)) for l in range(50, 60000, 5))
        shown = float(label().split('visible light: ')[1].split('%')[0])
        assert abs(shown / (100 * v / whole) - 1) < .2, (t, shown, 100 * v / whole)
    go('potential', 'ironph')
    fe = page.evaluate("TEST.E[25].E0")
    for ph in (0, 4, 7):
        page.click(f'[data-fk="{ph}"]')
        assert f'oxygen − iron: {1.23 - .0592 * ph - fe:.2f} V, hydrogen − iron: {-.0592 * ph - fe:.2f} V' in label()
    # the steps are the energies of the page, and the cycle closes on the enthalpies of formation
    go('jumps', 'mgostair')
    e = page.evaluate("[TEST.ies(TEST.E[11]).slice(0,2).map(v=>v>100?v:v*96.485),TEST.E[7].ea]")
    assert abs(e[0][0] - 738) < 2 and abs(e[0][1] - 1451) < 2 and abs(e[1] - 141) < 1
    assert '738 kJ/mol' in label() and '2,189 kJ/mol' in label() and '2,048 kJ/mol' in label()
    assert abs(-601.6 - 147.1 - 249.2 + 1000) < 5 and abs((-601.6 - 147.1 - 249.2) - (738 + 1451 - 141 + 750) + 3800) < 10


def test_a_flame_figure_takes_the_element_of_its_step_when_paged_to(open_page):
    """The figure is drawn again once the step has chosen its element, not with the element of the step before."""
    page = open_page('#view=cat&level=higher', width=1440, height=950)
    for t, k, want in (('colours', 5, 'Sodium: 589'), ('light', 4, 'Sodium: 589'), ('alkearth', 5, 'Calcium'), ('borons', 8, 'Indium')):
        page.evaluate("([t,k])=>tourGo(TOURS.findIndex(x=>x.id===t),k-2)", [t, k])
        page.wait_for_timeout(500)
        page.click('#tourN')
        page.wait_for_timeout(500)
        assert want in page.get_attribute('#tourF', 'aria-label'), t
        assert page.evaluate("document.activeElement.id") == 'tourN'


def _fig(page, t, f):
    page.evaluate("([t,f])=>{const i=TOURS.findIndex(x=>x.id===t);tourGo(i,TOURS[i].steps.findIndex(s=>s.fig===f))}", [t, f])
    page.wait_for_timeout(700)
    return lambda: page.get_attribute('#tourF', 'aria-label')


def test_the_figures_of_hunds_rule(open_page):
    page = open_page('#view=cat&level=expert', width=1440, height=950)
    # one electron in each box first: the count of lone ones, and no box ever holds two equal spins
    label = _fig(page, 'orbitals', 'hundp')
    for s, u in zip(('B', 'C', 'N', 'O', 'F', 'Ne'), (1, 2, 3, 2, 1, 0)):
        page.click(f'[data-fk="{s}"]')
        assert (f'{u} unpaired' if u else 'all in pairs') in label(), s
    label = _fig(page, 'halffull', 'hundd')
    for d in range(1, 11):
        page.click(f'[data-fk="{d}"]')
        u = d if d <= 5 else 10 - d
        assert (f'{u} unpaired' if u else 'all in pairs') in label(), d
    # the gap is that between the two lowest measured terms of the page
    label = _fig(page, 'orbitals', 'hundwhy')
    for s in ('C', 'Si', 'O'):
        page.click(f'[data-fk="{s}"]')
        L = page.evaluate("s=>window.QDATA.L[s].slice(0,3).map(l=>[l[1],l[2][0][1]])", s)
        assert [x[0] for x in L] == ['3P', '1D', '1S'] and L[0][1] == 0
        assert f'+{L[1][1]:.2f} eV' in label(), (L, label())
    # the ground terms worked out with the three rules are the measured ones
    label = _fig(page, 'spectra', 'hundrules')
    sup = str.maketrans('0123456789', '⁰¹²³⁴⁵⁶⁷⁸⁹')
    for s in ('C', 'N', 'O', 'Ti', 'Fe', 'Nd'):
        page.click(f'[data-fk="{s}"]')
        t, j = page.evaluate("s=>{const g=window.QDATA.L[s][0];return[g[1],g[2][0][0]]}", s)
        assert f"{t[0].translate(sup)}{t[1]}, J = {j}." in label(), (s, t, j, label())


def test_the_figures_of_the_split_d_orbitals(open_page):
    page = open_page('#view=cat&level=expert', width=1440, height=950)
    label = _fig(page, 'complexes', 'dclouds')
    assert page.locator('#tourF .dc').count() == 5 and page.locator('#tourF .lg').count() == 30
    page.click('[data-fk="tet"]')
    assert page.locator('#tourF .lg').count() == 20 and 'Above, t₂' in label()
    # the panel shows the same orbital among its ligands and says to which set it belongs
    assert page.get_attribute('#qlg6', 'aria-pressed') == 'true'
    for n, sets in ((6, ('e_g', 'e_g', 't₂g', 't₂g', 't₂g')), (4, ('to e:', 'to e:', 't₂:', 't₂:', 't₂:'))):
        page.evaluate(f"document.getElementById('qlg{n}').click()")
        for a, want in enumerate(sets):
            page.evaluate(f"document.getElementById('qa{a}').click()")
            text = page.inner_html('#qlgt').replace('e<sub>g</sub>', 'e_g')
            assert want in text, (n, a, text)
            assert ('higher' in text) == ((want == 'e_g') or want == 't₂:')
    # what the signs claim is true of the functions: xy turned by a quarter changes sign, p does not; d is even
    import math
    xy, z2 = (lambda x, y, z: x * y), (lambda x, y, z: 2 * z * z - x * x - y * y)
    p = (.3, .5, -.7)
    assert xy(-p[1], p[0], p[2]) == -xy(*p) and xy(*(-c for c in p)) == xy(*p)
    assert math.isclose(z2(*p), (p[2]**2 - p[0]**2) + (p[2]**2 - p[1]**2))
    _fig(page, 'complexes', 'symlab')
    assert [b.inner_text().split(':')[0] for b in page.locator('.fch.fo button').all()] == ['t', '2', 'g', 'e']
    label = _fig(page, 'complexes', 'hilo')
    for d, (hi, lo) in {3: (3, 3), 4: (4, 2), 5: (5, 1), 6: (4, 0), 7: (3, 1), 8: (2, 2)}.items():
        page.click(f'[data-fk="{d}"]')
        assert f'high spin: {hi};' in label() and f'low spin: {lo}.' in label(), label()
    # one electron in each box first pays off exactly when the climb costs less than the pair: bars on one scale
    gap, pair, gap2, pair2 = (b['height'] for b in page.evaluate("[...document.querySelectorAll('#tourF .cb')].map(n=>({height:n.getTotalLength()}))"))
    assert gap < pair == pair2 < gap2
    # the orbitals of the first four shells: 1 + 4 + 9 + 16; the panel shows the orbital the text speaks of
    _fig(page, 'orbitals', 'qgrid')
    assert page.locator('#tourF .ob').count() == 30 and page.get_attribute('#qa1', 'aria-pressed') == 'true'
    # two electrons in both fillings of p², four in p⁴
    _fig(page, 'orbitals', 'hundwhy')
    for s, n in (('C', 4), ('O', 8)):
        page.click(f'[data-fk="{s}"]')
        assert page.locator('#tourF .sa').count() == n


def test_a_step_with_a_figure_and_the_quantum_section_shows_both(open_page):
    """The tall card floats over the table, so that the cloud in the panel can be turned beside it."""
    page = open_page('#view=cat&level=expert', width=1440, height=950)
    for t, f, sel in (('complexes', 'dclouds', '#qcv'), ('complexes', 'hilo', '.qb'), ('orbitals', 'hundp', '.qb'), ('orbitals', 'qgrid', '#qcv'), ('spectra', 'hundrules', '#qls')):
        _fig(page, t, f)
        page.wait_for_timeout(700)
        a, b = page.evaluate("s=>[document.getElementById('tour'),document.querySelector(s)].map(n=>{const r=n.getBoundingClientRect();return[r.left,r.top,r.right,r.bottom]})", sel)
        assert b[1] >= 0 and b[1] < 900 and (a[2] <= b[0] or b[2] <= a[0]), (t, f, a, b)
        tile = page.evaluate("(()=>{const r=document.querySelector('#pt .tile.sel').getBoundingClientRect();return[r.left,r.top,r.right,r.bottom]})()")
        assert tile[2] <= a[0] or tile[0] >= a[2] or tile[3] <= a[1] or tile[1] >= a[3], (t, f, a, tile)


def test_the_notation_dilution_strength_and_redox_steps(open_page):
    """The four steps that close the gaps found in the review of all the tours."""
    page = open_page('')

    def show(tour, fig, key):
        label = _fig(page, tour, fig)
        page.click(f'[data-fk="{key}"]')
        page.wait_for_timeout(150)
        return label()
    want = {('shells', 'econf'): {'O': (8, '[He] 2s² 2p⁴'), 'Na': (11, '[Ne] 3s¹'), 'Cl': (17, '[Ne] 3s² 3p⁵'), 'Fe': (26, '[Ar] 3d⁶ 4s²')},
            ('mole', 'dilute'): {'1': (0.5, '0.2 mol/dm³'), '2': (1, '0.1 mol/dm³'), '10': (5, '0.02 mol/dm³')}}
    for (tour, fig), cases in want.items():
        for key, (n, text) in cases.items():
            label = show(tour, fig, key)
            assert text in label and str(n) in label, label
            if fig == 'econf':
                assert page.locator('#tourF svg circle[stroke="#0007"]').count() == n == page.evaluate('s=>TEST.E.find(e=>e.s===s).z', key)
            else:
                assert page.locator('#tourF svg circle').count() == 20
    # 1.3% of 0.1 mol/dm³ gives the pH of the text
    import math
    assert abs(-math.log10(0.1 / 75) - 2.9) < 0.05
    assert 'one molecule of 75' in show('acids', 'acidstr', 'w')
    assert 'C 0 → +4, oxidised; O 0 → −2, reduced' in show('oxstates', 'oxchange', 'C')
    assert show('oxstates', 'oxchange', 'Na').count('unchanged') == 4
    # what a tour uses, a tour before it explains
    T = {t['en']: t for t in page.evaluate('TOURS')}
    up = lambda t: set(t['pre']).union(*[up(T[p]) for p in t['pre']])
    ids = lambda i: {T[p]['id'] for p in up(next(t for t in T.values() if t['id'] == i))}
    assert 'shells' in ids('borons') & ids('conductors') & ids('halffull') & ids('dmetals')
    assert 'mole' in ids('redox') & ids('potential')


def test_graphite_has_one_hardness_everywhere(open_page):
    page = open_page('#carbon&view=mohs&level=core')
    tile = page.locator('#pt .tile').nth(5)
    assert '1–10' in tile.inner_text() and 'graphite 1–2, diamond 10' in tile.get_attribute('aria-label')
    assert page.evaluate('TEST.E[5].mohs') == 1.5


def test_the_tours_on_rates_electrolysis_and_molecular_orbitals(open_page):
    import math
    page = open_page('')

    def show(tour, fig, key):
        label = _fig(page, tour, fig)
        page.click(f'[data-fk="{key}"]')
        page.wait_for_timeout(150)
        return label()
    # equilibrium: 21.98% of HI decomposed at 443 °C (Bodenstein) gives K = 50, and the shares of the figure
    a = 0.2198
    assert abs(4 * (1 - a) ** 2 / a ** 2 - 78 ** 2 / 11 ** 2) < 0.3
    assert '78 HI, 11 H₂, 11 I₂' in show('rates', 'hieq', 'a') and '78 HI, 11 H₂, 11 I₂' in show('rates', 'hieq', 'b')
    # the share beyond the hill, exact formula against the sum drawn in the figure
    for t, want in ((300, '0.7%'), (400, '2.9%'), (600, '11%')):
        x = 15 / (8.314e-3 * t)
        p = 100 * (math.erfc(math.sqrt(x)) + 2 * math.sqrt(x / math.pi) * math.exp(-x))
        assert want in show('rates', 'boltz', str(t)) and abs(p - float(want[:-1])) < 0.2, (t, p)
    # 2 NO₂ ⇌ N₂O₄ at 0 and 100 °C: the constants of the demonstration are 58 and 0.066
    for t, k in ((0, 58), (100, 0.066)):
        x = int(re.search(r'NO₂ (\d+)%', show('rates', 'no2eq', str(t)))[1]) / 100
        assert abs((1 - x) / x ** 2 / k - 1) < 0.2, (t, x)
    # the energies of the first step are those of the tiles
    first = page.evaluate("TOURS.find(t=>t.id==='rates').steps[0].en")
    assert '520, 496 and 419 kJ/mol' in first and [round(page.evaluate('s=>TEST.E.find(e=>e.s===s).ie', x)) for x in ('Li', 'Na', 'K')] == [520, 496, 419]
    # Faraday: 10 A for an hour, with the atomic masses of the page
    for s, z in (('Ag', 1), ('Cu', 2), ('Al', 3)):
        m = float(page.evaluate('s=>TEST.E.find(e=>e.s===s).mass', s))
        assert f'{36000 / 96485 / z * m:.1f} g' in show('electrolysis', 'coulomb', s)
    assert '2 H₂O + 2 e⁻ → H₂ + 2 OH⁻' in show('electrolysis', 'ecell', 'brine')
    # molecular orbitals: order and unpaired electrons
    for s, order, lone in (('B2', 1, 2), ('C2', 2, 0), ('N2', 3, 0), ('O2', 2, 2), ('F2', 1, 0)):
        assert show('mos', 'modiag', s).startswith(s.replace('2', '₂')) and f'bond order {order}, unpaired electrons {lone}' in page.get_attribute('#tourF', 'aria-label')


def test_tours_cite_no_wikipedia(open_page):
    T = open_page('', 'en').evaluate('window.TOURS')
    assert not [(t['id'], k) for t in T for k, s in enumerate(t['steps'], 1) for u in s.get('src', []) if 'wikipedia' in u]

def test_the_figures_of_electronegativity(open_page):
    """The figures use the values of the page, and the text says what follows from them."""
    page = open_page('', width=1440, height=950)
    page.evaluate("()=>{window.go=f=>{const i=TOURS.findIndex(t=>t.id==='electroneg');tourGo(i,TOURS[i].steps.findIndex(s=>s.fig===f))}}")
    label = lambda: page.get_attribute('#tourF', 'aria-label')
    F = ['en', 'enM', 'enAR', 'enAL', 'enRA', 'enTO']
    E = {e[0]: e[1:] for e in page.evaluate("f=>TEST.E.map(e=>[e.s,...f.map(k=>e[k])])", F)}
    names = ['Pauling', 'Mulliken', 'Allred–Rochow', 'Allen', 'Rahm–Zeng–Hoffmann', 'Tantardini–Oganov']
    for fig in ('enrow', 'enmetals'):
        page.evaluate('f=>go(f)', fig)
        page.wait_for_timeout(300)
        for k, n in enumerate(names):
            order = re.search(re.escape(n) + r': ([\w <]+)[;.]', label())[1].split(' < ')
            assert [E[s][k] for s in order] == sorted(E[s][k] for s in order), (fig, n)
            if fig == 'enrow':
                assert order == ('Li B Be C N O F' if n == 'Mulliken' else 'Li Be B C N O F').split()
            else:
                assert all((E[s][k] > E['H'][k]) == (k == 0) for s in ('W', 'Pt', 'Au'))
                assert k in (0, 1) or all(E[s][k] < E['B'][k] for s in ('W', 'Mo', 'Pt', 'Au'))
    assert [E['S'][k] > E['C'][k] for k in range(6)] == [True, False, False, True, False, True]
    page.evaluate("go('enmull')")
    page.wait_for_timeout(300)
    got = re.findall(r'\b([A-Z][a-z]?) (\d+\.\d+)', label())
    assert len(got) == 8 and all(abs(float(v) - E[s][1]) < .006 for s, v in got)
    page.evaluate("go('ensurplus')")
    page.wait_for_timeout(300)
    for s, near in (('F', .11), ('Cl', .03), ('Br', .04), ('I', .25)):
        page.click(f'[data-fk={s}]')
        a, b = map(float, re.search(r'√ (\d+\.\d+), difference in the table (\d+\.\d+)', label()).groups())
        assert abs(b - (E[s][0] - E['H'][0])) < .006 and abs(a - b) < near, s
    page.evaluate("go('enpull')")
    page.wait_for_timeout(300)
    got = re.findall(r'(\w+): \+(\d+\.\d+), (\d+) pm, (\d+\.\d+)', label())
    assert len(got) == 4
    for s, z, r, v in got:
        assert abs(.359 * float(z) / (float(r) / 100) ** 2 + .744 - float(v)) < .03 and abs(float(v) - E[s][2]) < .006
    assert abs(.359 * 4.85 / .57 ** 2 + .744 - 6.1) < .02


def test_a_tour_named_in_a_text_is_a_link_there_and_back(open_page):
    for lang in ('en', 'hu'):
        page = open_page('', lang)
        tours = page.evaluate('window.TOURS')
        ids = {t['id']: k for k, t in enumerate(tours)}
        for i, t in enumerate(tours):
            for n, s in enumerate(t['steps']):
                go = s.get('go', [])
                words = [g[1 if lang == 'en' else 2] for g in go]
                assert all(s[lang].count(w) == 1 for w in words), (t['id'], n + 1, words)
                # a title of another tour, or “the tour on …”, without a link
                rest = s[lang]
                for w in words:
                    rest = rest.replace(w, '§')
                assert not [o['id'] for o in tours if o is not t and o[lang] in rest], (t['id'], n + 1)
                if lang == 'en':
                    assert not re.search(r'\b(?:the|in|as) (?:\w+ )?tours? (?:on|about)\b|next tour', rest), (t['id'], n + 1)
                if go:
                    page.evaluate(f'tourGo({i},{n})')
                    links = page.locator('#tour a.tgo')
                    assert links.all_inner_texts() == [w for w in sorted(words, key=s[lang].index)], (t['id'], n + 1)
                    assert sorted(links.evaluate_all('a=>a.map(x=>+x.dataset.t)')) == sorted(ids[g[0]] for g in go)
    page = open_page('')
    page.evaluate("tourGo(TOURS.findIndex(t=>t.id==='atomhist'),5)")
    page.locator('#tour a.tgo').first.click()
    assert page.inner_text('#tour h2') == 'Shells and subshells: how do we know?'
    page.click('#tourN')
    assert 'How we came to know the atom, step 6' in page.inner_text('#tourR')
    page.click('#tourR')
    assert 'How we came to know the atom · Step 6 of' in page.inner_text('#tour') and page.locator('#tourR').count() == 0
    page.evaluate("tourGo(TOURS.findIndex(t=>t.id==='mole'),0)")
    assert page.locator('#tourR').count() == 0


def test_the_tour_on_weighing_atoms(open_page):
    page = open_page('')
    i = page.evaluate("TOURS.findIndex(t=>t.id==='weights')")
    fig = lambda n: (page.evaluate(f'tourGo({i},{n - 1})'), page.wait_for_timeout(200))
    label = lambda: page.get_attribute('#tourF', 'aria-label')
    pick = lambda k: page.click(f'[data-fk="{k}"]')
    # 8 g of oxygen, 1 g of hydrogen: the formula decides
    fig(1)
    assert 'HO: 8' in label() and 'H₂O: 16' in label() and 'HO₂: 4' in label()
    # Humboldt and Gay-Lussac 1805: what was put in is what was used up and what was left
    fig(4)
    pick('h')
    assert '300 H₂ + 100 O₂' in label() and '101.3 H₂' in label() and '100 O₂ and 198.7 H₂' in label()
    pick('o')
    assert '200 H₂ + 200 O₂' in label() and '101.7 O₂' in label() and '98.3 O₂ and 200 H₂' in label()
    # the atoms add up on both sides of every reaction
    fig(6)
    for k in ('H2O', 'NH3', 'HCl', 'CO2'):
        pick(k)
        sides = [collections.Counter() for _ in 'ab']
        for side, half in zip(sides, re.search(r'\. ([^.]*?→[^.]*)\.', label()).group(1).split('→')):
            for term in half.split('+'):
                n, f = re.match(r'\s*(\d*)\s*(\S+)', term).groups()
                for el, q in re.findall(r'(Cl|[A-Z])([₀-₉]*)', f):
                    side[el] += int(n or 1) * int(q.translate(str.maketrans('₀₁₂₃₄₅₆₇₈₉', '0123456789')) or 1)
        assert sides[0] == sides[1] and sides[0], k
    # Cannizzaro: the weights agree with the formulas we use today
    today = {'methane': 'C1H4', 'carbon monoxide': 'C1O1', 'carbon dioxide': 'C1O2', 'ethylene': 'C2H4', 'alcohol': 'C2H6O1', 'ether': 'C4H10O1', 'hydrogen chloride': 'H1Cl1', 'hydrogen': 'H2', 'water': 'H2O1', 'ammonia': 'N1H3',
             'oxygen': 'O2', 'acetic acid': 'C2H4O2', 'ethyl chloride': 'C2H5Cl1', 'chlorine': 'Cl2', 'ethylene chloride': 'C2H4Cl2'}
    unit = {'C': 12, 'H': 1, 'O': 16, 'N': 14, 'Cl': 35.5}
    fig(7)
    for el in ('C', 'H', 'O', 'Cl'):
        pick(el)
        rows = re.findall(r'([a-z ]+): ([\d.]+), (\w+) ([\d.]+) = (\d+) × (\d+(?:\.\d)?)', label())
        assert len(rows) >= 4
        for name, total, e, part, n, u in rows:
            f = {a: int(b) for a, b in re.findall(r'(Cl|[CHON])(\d+)', today[name.strip()])}
            assert float(total) == sum(unit[a] * b for a, b in f.items()) and int(n) == f[e] and float(part) == int(n) * float(u) == f[e] * unit[e], name
    # copper: with CuO in line with the other metals, with CuO₂ twice as much
    fig(8)
    pick('1')
    v = [int(x) for x in re.findall(r': (\d+) J', label())]
    assert max(v) - min(v) <= 3
    pick('2')
    v = [int(x) for x in re.findall(r': (\d+) J', label())]
    assert v[0] > 1.7 * max(v[1:])


def test_the_tour_on_the_size_of_atoms(open_page):
    page = open_page('')
    i = page.evaluate("TOURS.findIndex(t=>t.id==='radii')")
    fig = lambda n: (page.evaluate(f'tourGo({i},{n - 1})'), page.wait_for_timeout(200))
    label = lambda: page.get_attribute('#tourF', 'aria-label')
    text = ' '.join(s['en'] for s in page.evaluate(f'TOURS[{i}].steps'))
    # the radii named in the text are those of the page
    e = page.evaluate("Object.fromEntries(TEST.E.map(e=>[e.s,{rad:e.rad,met:e.met,ion:e.ion,vdw:e.vdw,vol:e.vol,xvol:e.xvol}]))")
    na, cl, cu = e['Na'], e['Cl'], e['Cu']
    assert f"for sodium {na['rad']}, {na['met']}, {na['ion']} and {na['vdw']} pm" in text and (cl['rad'], cl['ion'], cl['vdw']) == (102, 181, 182)
    assert f"carbon {e['C']['rad']} and chlorine {cl['rad']} pm give a C–Cl bond of {e['C']['rad'] + cl['rad']} pm" in text
    assert f"{cu['vol']:.2f} cm³ per mole" in text and round(cu['vol'] / 602.214, 4) == round(cu['xvol'] / 602.214, 4) == 0.0118 and round(.3615 ** 3, 4) == 0.0472
    # the cloud of hydrogen
    fig(1)
    share = lambda r: 1 - math.exp(-2 * r / 52.918) * (1 + 2 * r / 52.918 + 2 * (r / 52.918) ** 2)
    for r in (31, 53, 120):
        assert f'{r} pm' in label() and f': {round(100 * share(r))}%' in label() and f'{round(100 * share(r))}%' in text
    # both conventions share out the same distance
    fig(4)
    for k, a, b in (('i', na['ion'], cl['ion']), ('c', na['ion'] + 14, cl['ion'] - 14)):
        page.click(f'[data-fk="{k}"]')
        assert f'Na⁺ {a}, Cl⁻ {b} pm' in label() and a + b == 283


def test_the_tour_on_the_x_ray_experiment(open_page):
    page = open_page('')
    i = page.evaluate("TOURS.findIndex(t=>t.id==='xray')")
    fig = lambda n: (page.evaluate(f'tourGo({i},{n - 1})'), page.wait_for_timeout(200))
    label = lambda: page.get_attribute('#tourF', 'aria-label')
    steps = [s['en'] for s in page.evaluate(f'TOURS[{i}].steps')]
    text = ' '.join(steps)
    e = page.evaluate("Object.fromEntries(TEST.E.map(e=>[e.s,{vol:e.vol,xvol:e.xvol}]))")
    cu = e['Cu']
    assert f"{cu['vol']:.2f} cm³" in text and round(cu['vol'] / 602.214, 4) == round(cu['xvol'] / 602.214, 4) == 0.0118 and round(.3615 ** 3, 4) == 0.0472
    # four measured angles, one cube
    d = lambda t: 154.2 / 2 / math.sin(math.radians(t / 2))
    peaks = {43.2: 3, 50.5: 4, 74.1: 8, 89.9: 11}
    assert '209, 181, 128 and 109 pm' in text and [round(d(t)) for t in peaks] == [209, 181, 128, 109]
    assert all(abs(d(t) * math.sqrt(n) - 361.5) < 1.5 for t, n in peaks.items())
    fig(3)
    for t in peaks:
        page.click(f'[data-fk="{t}"]')
        assert f'2θ = {t}°' in label() and 'strong beam' in label()
    page.click('[data-fk="30"]')
    assert 'Hardly' in label()
    fig(4)
    assert '21.6°' in label() and f'{math.degrees(math.asin(154.2 / 4 / d(43.2))):.1f}' == '10.6'
    fig(6)
    for t in (43.2, 50.5, 74.1):
        assert f'2θ = {t}°: {d(t):.1f} pm × √{peaks[t]} = {d(t) * math.sqrt(peaks[t]):.1f} pm' in label()
    fig(7)
    assert '24.6°' in label() and round(2 * math.degrees(math.asin(154.2 / 2 / 361.5)), 1) == 24.6
    # the comparison is counted again from the data
    off = {s: abs(v['xvol'] / v['vol'] - 1) * 100 for s, v in e.items() if v['vol'] and v['xvol']}
    assert f'For {sum(x <= .5 for x in off.values())} of the {len(off)} elements' in text and f'for {sum(x <= 2 for x in off.values())} within two percent' in text
    assert 'question=19' in page.evaluate(f'TOURS[{i}].steps[8].h')
    # iron oxide: Fe : O = 0.945
    fig(10)
    V = .4301 ** 3 * 602.214
    extra, gap = 4 * (55.845 + 1.058 * 15.999) / V, 4 * (.945 * 55.845 + 15.999) / V
    assert f'{extra:.2f}' in label() and f'{gap:.2f}' in label() and '5.73' in label()
    # its charges: 200 oxide ions, 189 iron ions
    fig(11)
    assert 200 * .945 == 189 and 167 + 22 == 189 and 167 * 2 + 22 * 3 == 400 and '167 Fe²⁺ and 22 Fe³⁺' in label()
    page.click('[data-fk="all"]')
    assert '378' in label()
    ie = page.evaluate("['Fe','Mg'].map(s=>TEST.ies(TEST.E.find(e=>e.s===s))[2])")
    kj = [round(v * (96.485 if v < 1000 else 1), -1) for v in ie]
    assert f'{kj[0]:.0f} kJ/mol for iron, but {kj[1]:.0f} for magnesium' in text


def test_the_tour_on_avogadros_number(open_page):
    page = open_page('')
    i = page.evaluate("TOURS.findIndex(t=>t.id==='avogadro')")
    fig = lambda n: (page.evaluate(f'tourGo({i},{n - 1})'), page.wait_for_timeout(200))
    label = lambda: page.get_attribute('#tourF', 'aria-label')
    text = ' '.join(s['en'] for s in page.evaluate(f'TOURS[{i}].steps'))
    # Millikan 1917 and the crystals, charges in 10⁻¹⁰ esu
    n = [96485.33 / (q * 1e-10 / 2.99792458e9) / 1e23 for q in (4.8021, 4.774)]
    assert f'the crystals gave {n[0]:.2f}, but Millikan’s charge gave {n[1]:.2f}' in text
    assert round(4 * 7.09 / 4 / .0118 / 100, 1) == 6.0
    # the difference of the two volumes is counted again from the data
    fig(6)
    e = page.evaluate("Object.fromEntries(TEST.E.map(e=>[e.s,{vol:e.vol,xvol:e.xvol}]))")
    off = {s: abs(v['xvol'] / v['vol'] - 1) * 100 for s, v in e.items() if v['vol'] and v['xvol']}
    c = [sum(a < x <= b for x in off.values()) for a, b in ((-1, .1), (.1, .5), (.5, 1), (1, 2), (2, 99))]
    assert [int(x) for x in re.findall(r'%: (\d+)', label())] == c and len(off) == 86
    assert ', '.join(sorted((s for s in off if off[s] > 2), key=lambda s: -off[s])) == 'Br, Hg, B, P, Pu, Ba, Sr'
    # the silicon ball
    fig(7)
    V = 1000 / 2.329
    assert f'{20 * (V * 3 / 4 / math.pi) ** (1 / 3):.1f} mm' in label() and f'{V:.0f} cm³' in label() and f'{.5431 ** 3:.4f} nm³' in label()
    assert f'{8 * V / .5431 ** 3 / 1e4:.2f} × 10²⁵' in label()
    # the figures with buttons
    for step, keys in ((5, ('off', 'on')), (9, ('old', 'new'))):
        fig(step)
        seen = set()
        for k in keys:
            page.click(f'[data-fk="{k}"]')
            seen.add(label())
        assert len(seen) == 2


def test_the_progress_can_be_cleared_with_a_tour_chosen(open_page):
    """The button stands under the map on every screen, also when the map was opened from a tour; the first tap only asks."""
    for w, h in ((1440, 950), (1180, 820), (820, 1180), (390, 844)):
        page = open_page('', 'en', w, h)
        page.evaluate("localStorage.setItem('pt-tours','[\"read\",\"atom\"]')")
        page.reload()
        page.evaluate('tourGo(2,TOURS[2].steps.length)')
        page.click('#tourMap')
        page.wait_for_selector('#tmR')
        b = page.locator('#tmR').bounding_box()
        assert b['y'] >= 0 and b['y'] + b['height'] <= h and b['x'] + b['width'] <= w
        page.locator('.tkn').first.click()
        page.click('#tmR')
        assert 'Tap again' in page.inner_text('#tmR') and page.evaluate("localStorage.getItem('pt-tours')")
        page.screenshot(path=f'/tmp/map{w}.png')
        page.click('#tmR')
        assert not page.query_selector('#tmR') and page.evaluate("localStorage.getItem('pt-tours')") is None


def test_the_figures_of_molecule_or_metal(open_page):
    """The distances of the figures follow from the lattices of the page, and the ratios in the text from the distances."""
    page = open_page('', width=1440, height=950)
    import itertools
    from math import dist, sqrt
    near = {'I': (273, 353), 'Cu': (256, 256), 'Se': (237, 344), 'Te': (284, 349), 'Po': (336, 336), 'As': (252, 312), 'Sb': (291, 335), 'Bi': (307, 353), 'Ga': (247, 270)}
    cells = page.evaluate("Object.fromEntries('I Se Te As Sb Bi Ga'.split(' ').map(s=>[s,LATTICE.D[s][0]]))")
    for s, c in cells.items():
        a = c['a']
        if c['t'] in ('as', 'chain'):
            v = [[a, 0, 0], [-a / 2, a * sqrt(3) / 2, 0], [0, 0, c['c']]]
            atoms = [[x, y, w + k * c['z']] for k in (1, -1) for x, y, w in ((0, 0, 0), (2 / 3, 1 / 3, 1 / 3), (1 / 3, 2 / 3, 2 / 3))] if c['t'] == 'as' else \
                [[c['u'], 0, 0], [0, c['u'], 1 / 3], [-c['u'], -c['u'], 2 / 3]]
        else:
            v, y, z = [[a, 0, 0], [0, c['b'], 0], [0, 0, c['c']]], c['y'], c['z']
            atoms = [[0, y, z], [0, -y, -z], [0, .5 - y, z + .5], [0, y + .5, .5 - z]]
            atoms += [[.5, q[1] + .5, q[2]] for q in atoms]
        at = lambda q: [sum(q[m] * v[m][j] for m in range(3)) for j in range(3)]
        d = sorted(100 * dist(at(atoms[0]), at([q[k] + n[k] for k in range(3)])) for q in atoms for n in itertools.product(range(-2, 3), repeat=3))[1:]
        assert abs(d[0] - near[s][0]) <= 1 and abs(next(x for x in d if x > d[0] * 1.03) - near[s][1]) <= 1, (s, d[:5])
    step = lambda f: page.evaluate("f=>{const i=TOURS.findIndex(t=>t.id==='border');tourGo(i,TOURS[i].steps.findIndex(s=>s.fig===f))}", f)
    for fig, names in (('gapmol', 'I Cu'), ('gapchain', 'Se Te Po'), ('gaplayer', 'As Sb Bi'), ('gappair', 'I Ga Cu')):
        step(fig)
        page.wait_for_timeout(300)
        label = page.get_attribute('#tourF', 'aria-label')
        for s in names.split():
            a, b = near[s]
            assert f'{s}: {a} pm, {b} pm, ratio {b / a:.2f}' in label
    text = page.evaluate("TOURS.find(t=>t.id==='border').steps.map(s=>s.en).join(' ')")
    for s in ('I', 'Se', 'Te', 'As', 'Sb', 'Ga'):
        assert f'{near[s][1] / near[s][0]:.2f}' in text, s
    assert near['Bi'][1] / near['Bi'][0] - near['Sb'][1] / near['Sb'][0] < .005
    step('squeeze')
    page.wait_for_timeout(300)
    assert '14–24 GPa' in page.get_attribute('#tourF', 'aria-label')
