"""The scatter plot draws exactly the elements it counts."""
import re
import zipfile
from xml.etree import ElementTree

import pytest

DRAWN = '''()=>{const n=document.querySelectorAll('#ana svg g[data-z]').length,t=[...document.querySelectorAll('#ana .note')].map(x=>x.textContent).join(' '),m=t.match(/(\\d+) elements\\)/);
  return[n,m&&+m[1],/NaN|undefined|Infinity/.test(document.querySelector('#ana svg').outerHTML)]}'''
SET = '''([id,v])=>{const s=document.getElementById(id);s.value=v;s.onchange({target:s})}'''
OPTIONS = 'id=>[...document.getElementById(id).options].map(o=>o.value)'


def start(open_page):
    return open_page('#iron&view=scat&x=z&y=ie&level=advanced')


def test_every_pair_of_axes(open_page):
    page = start(open_page)
    keys, bad = page.evaluate(OPTIONS, 'anx'), []
    for i, x in enumerate(keys):
        for y in keys[i + 1:]:
            page.evaluate("()=>{location.hash='#iron&view=cat'}")
            page.evaluate("([x,y])=>{location.hash=`#iron&view=scat&x=${x}&y=${y}&level=advanced`}", [x, y])
            page.wait_for_function("([x,y])=>document.getElementById('anx')?.value===x&&document.getElementById('any').value===y", arg=[x, y])
            drawn, counted, broken = page.evaluate(DRAWN)
            if broken or (counted is not None and drawn != counted) or drawn == 0:
                bad.append((x, y, drawn, counted))
    assert not bad


@pytest.mark.parametrize('axes', [('crust', 'price'), ('z', 'ea'), ('rad', 'ie')])
def test_no_size_choice_hides_an_element(open_page, axes):
    page = open_page(f'#iron&view=scat&x={axes[0]}&y={axes[1]}&level=advanced')
    bad = []
    for size in page.evaluate(OPTIONS, 'ans'):
        page.evaluate(SET, ['ans', size])
        drawn, counted, broken = page.evaluate(DRAWN)
        if broken or drawn != counted:
            bad.append((size, drawn, counted))
    assert not bad


def test_a_property_is_never_compared_with_itself(open_page):
    page = start(open_page)
    assert page.evaluate("document.querySelector('#any option[value=z]').disabled && document.querySelector('#anx option[value=ie]').disabled")
    page = open_page('#iron&view=scat&x=z&y=z&level=advanced')
    assert page.evaluate("document.getElementById('anx').value !== document.getElementById('any').value")


def test_weak_correlation_is_not_called_no_link(open_page):
    text = open_page('#iron&view=scat&x=z&y=ea&level=advanced').inner_text('#ana')
    assert 'no steady trend' in text and 'repeating pattern' in text


def test_reference_line_follows_the_log_scale(open_page):
    """Dulong and Petit's 3R stays among the dots, and the scales survive in the link."""
    page = open_page('#iron&view=scat&level=advanced&question=7&log=y')
    assert page.get_attribute('#ana [data-a=ly]', 'aria-pressed') == 'true'
    top, bottom, line = page.evaluate("()=>{const y=[...document.querySelectorAll('#ana svg circle')].map(c=>+c.getAttribute('cy'));return[Math.min(...y),Math.max(...y),+document.querySelector('#ana svg .fit').getAttribute('d').match(/ ([\\d.-]+)H/)[1]]}")
    assert top < line < bottom
    page.click('#ana [data-a=lx]')
    page.wait_for_function("location.hash.includes('log=xy')")


def test_same_size_line_needs_equal_scales(open_page):
    page = open_page('#iron&view=scat&level=advanced&question=9')
    assert page.locator('#ana svg .fit').count() == 1
    page.click('#ana [data-a=lx]')
    assert page.locator('#ana svg .fit').count() == 0
    page.click('#ana [data-a=ly]')
    assert page.locator('#ana svg .fit').count() == 1


def test_powers_of_ten_are_raised(open_page):
    page = open_page('#astatine&view=scat&level=advanced&x=z&y=crust')
    page.locator('#ana svg g[data-z="85"] circle').scroll_into_view_if_needed()
    spot = page.evaluate("()=>{const g=document.querySelector('#ana svg g[data-z=\"85\"] circle').getBoundingClientRect();return[g.x+g.width/2,g.y+g.height/2]}")
    page.mouse.move(5, 5)
    page.mouse.move(*spot)
    page.wait_for_function("document.getElementById('tip').textContent")
    assert '10⁻²⁰' in page.inner_text('#tip')


def test_dashed_border_stays_inside_the_bond_triangle(open_page):
    page = open_page('#sodium&view=bond&level=intermediate')
    inside = page.evaluate("""()=>{const p=[...document.querySelectorAll('#ana svg path')],n=d=>(d.match(/-?[\\d.]+/g)||[]).map(Number),
      t=p.map(x=>x.getAttribute('d')).find(d=>/Z$/.test(d)&&n(d).length===6),l=p.find(x=>x.classList.contains('fit')||getComputedStyle(x).strokeDasharray!=='none');
      const [ax,ay,bx,by,cx,cy]=n(t),side=(x,y)=>[[ax,ay,cx,cy],[bx,by,cx,cy]].map(([a,b,c,d])=>Math.abs((c-a)*(y-b)-(d-b)*(x-a))/Math.hypot(c-a,d-b)),q=n(l.getAttribute('d'));
      return[Math.min(...side(q[0],q[1])),Math.min(...side(q.at(-2),q.at(-1)))]}""")
    assert max(inside) < 1.5


NOTES = "()=>[...document.querySelectorAll('#ana .note')].map(x=>x.textContent).join(' ')"


@pytest.mark.parametrize('lang, how, careful', [
    ('en', 'The vertical axis shows how much heat', 'Careful:'), ('hu', 'A függőleges tengely azt mutatja', 'Vigyázat:')])
def test_calculated_axes_are_explained(open_page, lang, how, careful):
    """The heat question says how its axis is calculated; freely chosen pairs name the formula, independent pairs carry no warning."""
    page = open_page('#iron&view=scat&level=advanced', lang)
    page.evaluate("()=>{const s=document.getElementById('anq');s.value=[...s.options].find(o=>/same heat|ugyanannyi hőt/.test(o.textContent)).value;s.onchange({target:s})}")
    text = page.evaluate(NOTES)
    assert how in text and careful not in text
    assert 'causes the other' not in text and 'melyik okozza' not in text
    text = open_page('#iron&view=scat&x=vol&y=dens&level=advanced', lang).evaluate(NOTES)
    assert careful in text and ('/ density' in text or '/ sűrűség' in text)
    assert careful not in open_page('#iron&view=scat&x=rad&y=mp&level=advanced', lang).evaluate(NOTES)


def test_review_fixes_periods_blocks_and_gaps(open_page):
    # lanthanides and actinides keep their period, the d block is not translated as a day, and what is left out is counted by its reason
    page = open_page('#view=scat&x=z&y=pol&colour=per&level=university')
    chips = page.evaluate("[...document.querySelectorAll('.chips .chip')].map(c=>c.textContent.trim())")
    assert chips == ['Period 1 2', 'Period 2 8', 'Period 3 8', 'Period 4 18', 'Period 5 18', 'Period 6 32', 'Period 7 32']
    page = open_page('#view=scat&question=11&level=university', 'hu')
    chips = page.evaluate("[...document.querySelectorAll('.chips .chip')].map(c=>c.textContent.trim())")
    assert 'd 31' in chips and not any('nap' in c for c in chips)
    page = open_page('#view=scat&question=13&level=university')
    t = page.text_content('main')
    assert 'not defined for them here' in t and '(F, La' in t


def test_free_ion_moment_counts_4s(open_page):
    page = open_page('#zinc&view=spin&charge=1&level=university')
    assert '1.73 BM' in page.text_content('#info')


def test_questions_open_at_two_levels(open_page):
    page = open_page('#view=scat&level=core')
    core = page.locator('#anq option').all_inner_texts()
    assert len(core) == 10 and page.locator('#anq optgroup').count() == 0
    shows = lambda p: (p.input_value('#anq'), 'Atomic volume' in p.text_content('#ana svg'))
    assert shows(page) == ('1', True) and 'How to read it' in page.inner_text('#ana')
    other = open_page('#view=cat&level=core')
    other.evaluate("setMode('scat')")
    assert shows(other) == ('1', True)
    other = open_page('#view=scat&question=1')
    other.click('#level [data-lv="2"]')
    assert shows(other) == ('1', True)
    page = open_page('#view=scat&level=higher')
    assert page.locator('#anq option').count() == 20
    assert page.evaluate("[...document.querySelectorAll('#anq optgroup')].map(g=>[g.label,g.children.length])") == [['Core', 10], ['Advanced', 10]]


def test_a_link_to_an_advanced_question_opens_that_level(open_page):
    page = open_page('#view=scat&question=14&level=core')
    assert page.evaluate("document.querySelector('#level [aria-pressed=true]').dataset.lv") == '3' and page.input_value('#anq') == '13'
    page.click('#level [data-lv="2"]')
    assert page.input_value('#anq') == '1'


def test_short_answers_at_the_core_level(open_page):
    core, high = (open_page(f'#view=scat&question=15&level={l}').inner_text('#ana') for l in ('core', 'higher'))
    assert 'americium' not in core and 'chlorine' in core and 'americium' in high


def test_legend_questions_open_at_most_one_level_up(open_page):
    for view, shown in {'crust': False, 'bp': False, 'mp': True}.items():
        page = open_page(f'#view={view}')
        assert (page.locator('.ql').count() == 1) == shown, view
    page = open_page('#view=bp&level=core')
    assert 'opens at the advanced level' in page.inner_text('.ql') and 'level=higher' in page.get_attribute('.ql a', 'href')


def test_own_axes_only_at_the_expert_level(open_page):
    own = '#anx, #any, #ans, #ana [data-a=swap], #ana [data-a=lx], #ana [data-a=ly], #ana [data-a=fit]'
    page = open_page('#view=scat&level=higher')
    assert page.locator(own).count() == 0 and page.locator('#anq').count() == 1
    page.click('#level [data-lv="4"]')
    assert page.locator(own).count() == 7
    page.select_option('#anx', 'en')
    page.select_option('#any', 'ie')
    page.click('#ana [data-a=fit]')
    page.click('#level [data-lv="3"]')
    assert page.locator(own).count() == 0 and page.input_value('#anq') == '1'
    assert page.locator('#ana svg .fit').count() == 0 and 'Atomic volume' in page.text_content('#ana svg')
    page = open_page('#view=scat&x=en&y=ie&level=higher')
    assert page.evaluate("document.querySelector('#level [aria-pressed=true]').dataset.lv") == '4' and page.input_value('#anx') == 'en'


@pytest.mark.parametrize('lang, title', [('en', 'also conduct heat well'), ('hu', 'A hőt is jól vezeti')])
def test_the_two_conductivities(open_page, lang, title):
    page = open_page('#view=scat&question=18&level=higher', lang)
    assert title in page.locator('#anq option:checked').inner_text()
    text = page.inner_text('#ana')
    assert 'Wiedemann' in text and '1853' in text and page.locator('#ana svg path.fit').count() == 1
    e = page.evaluate("TEST.E.filter(e=>e.rho&&e.tc).map(e=>[e.s,e.tc/(1000/e.rho)])")
    r = sorted(v for s, v in e if s != 'C')
    assert abs(2.44e-8 * 300 * 1e6 - 7.32) < .01 and 7 < r[len(r) // 2] < 9  # W/(m·K) for each MS/m: theory and the values shown
    assert dict(e)['C'] > 1000
    for view in ('tc', 'cond'):
        assert 'question=18' in open_page(f'#view={view}&level=core', lang).get_attribute('.ql a', 'href')


def test_the_levels_have_their_new_names_and_old_links_work(open_page):
    assert open_page('', 'hu').locator('#level button').all_inner_texts() == ['Alap', 'Közép', 'Haladó', 'Profi']
    page = open_page('#gold&view=rel&level=university')
    assert page.locator('#level button').all_inner_texts() == ['Starter', 'Core', 'Advanced', 'Expert']
    assert page.evaluate("document.querySelector('#level [aria-pressed=true]').dataset.lv") == '4'
    page.click('#level [data-lv="3"]')
    page.click('#level [data-lv="4"]')
    page.wait_for_url('**level=expert*')


@pytest.mark.parametrize('lang, title', [('en', 'the same atomic volume'), ('hu', 'Ugyanakkora atomtérfogatot')])
def test_two_ways_to_the_atomic_volume(open_page, lang, title):
    """From the density and from the crystal cell: independent numbers, compared under Patterns and shown together in the panel."""
    page = open_page('#bromine&view=scat&question=19&level=higher', lang)
    assert title in page.locator('#anq option:checked').inner_text() and page.locator('#ana svg path.fit').count() == 1
    e = {s: (v, x) for s, v, x in page.evaluate('TEST.E.map(e=>[e.s,e.vol,e.xvol])')}
    assert sum(x is not None for v, x in e.values()) == 96
    both = {s: x / v - 1 for s, (v, x) in e.items() if v and x}
    assert page.locator('#ana svg g[data-z]').count() == len(both) == 86
    assert {s for s, d in both.items() if abs(d) > .025} == {'B', 'Br', 'Hg', 'P'} and -.22 < both['Br'] < -.19
    assert .89 < sum(abs(d) <= .02 for d in both.values()) / len(both) < .93
    assert 'question=19' in open_page('#iron&view=lat&level=higher', lang).get_attribute('.ql a', 'href')
    label = {'en': 'Atomic volume from the crystal', 'hu': 'Atomtérfogat a kristályból'}[lang]
    row = lambda p: p.locator('.props dt', has_text=label)
    page = open_page('#neon&view=vol&level=higher', lang)
    assert '13' in row(page).locator('xpath=following-sibling::dd[1]').inner_text()
    assert '—' in row(open_page('#radon&view=vol&level=higher', lang)).locator('xpath=following-sibling::dd[1]').inner_text()
    assert row(open_page('#neon&view=vol&level=core', lang)).count() == 0


@pytest.mark.parametrize('lang', ['en', 'hu'])
def test_the_plot_can_be_exported(open_page, tmp_path, lang):
    """The data as csv and xlsx, the picture as svg, png and pdf: every element of the plot, with the numbers shown."""
    page = open_page('#bromine&view=scat&question=19&level=higher', lang)
    vals = {s: (v, x) for s, v, x in page.evaluate('TEST.E.filter(e=>e.vol&&e.xvol).map(e=>[e.s,e.vol,e.xvol])')}

    def save(kind):
        page.click('.xp summary')
        with page.expect_download() as d:
            page.click(f'[data-xp={kind}]')
        assert d.value.suggested_filename == f'elementography-vol-xvol.{kind}'
        d.value.save_as(tmp_path / f'x.{kind}')
        return (tmp_path / f'x.{kind}').read_bytes()

    text = save('csv').decode('utf-8-sig')
    rows = [r.split(';' if lang == 'hu' else ',') for r in text.strip().split('\r\n')]
    num = (lambda x: float(x.replace(',', '.'))) if lang == 'hu' else float
    assert {r[1] for r in rows[1:]} == set(vals)
    assert all(abs(num(r[3]) - vals[r[1]][0]) < 1e-3 and abs(num(r[4]) - vals[r[1]][1]) < 1e-3 for r in rows[1:])
    save('xlsx')
    with zipfile.ZipFile(tmp_path / 'x.xlsx') as z:
        assert z.testzip() is None
        for n in z.namelist():
            ElementTree.fromstring(z.read(n))
        assert len(ElementTree.fromstring(z.read('xl/worksheets/sheet1.xml')).findall('.//{*}row')) == len(vals) + 1
    svg = save('svg').decode('utf-8')
    ElementTree.fromstring(svg)
    assert 'var(' not in svg and 'class=' not in svg and '>Br<' in svg and ('Ugyanakkora' if lang == 'hu' else 'the same atomic volume') in svg
    png = save('png')
    assert png[:8] == b'\x89PNG\r\n\x1a\n' and int.from_bytes(png[16:20], 'big') == 3000
    pdf = save('pdf')
    assert pdf.startswith(b'%PDF-1.4') and pdf.rstrip().endswith(b'%%EOF')
    at = int(re.search(rb'startxref\n(\d+)', pdf)[1])
    assert pdf[at:at + 4] == b'xref'
    for k, off in enumerate(re.findall(rb'(\d{10}) 00000 n', pdf[at:]), 1):
        assert pdf[int(off):].startswith(b'%d 0 obj' % k)
    page.click('.chip[data-cl="1"]')
    assert len(save('csv').decode('utf-8-sig').strip().split('\r\n')) == 3  # only the two liquids that were picked out


@pytest.mark.parametrize('lang, title', [('en', 'Electronegativity ('), ('hu', 'Elektronegativitás (')])
def test_six_scales_of_electronegativity(open_page, lang, title):
    """The view switches between the scales from the Advanced level; Pauling stays the default, and the data keep their estimates marked."""
    page = open_page('#oxygen&view=en&level=higher', lang)
    box = page.locator('#key [data-ens]')
    tile = lambda s: page.evaluate("s=>[...document.querySelectorAll('#pt .tile')].find(t=>t.querySelector('.s')?.textContent===s).querySelector('.v').textContent", s).replace(',', '.')
    assert box.input_value() == 'pauling' and tile('O') == '3.44' and 'scale=' not in page.url
    page.click('#key h2')  # the address follows only after a real click
    seen = {}
    for k in ('mulliken', 'allred', 'allen', 'rahm', 'oganov'):
        box.select_option(k)
        page.wait_for_url(f'**scale={k}*')
        seen[k] = tile('O')
        assert title in page.locator('#key h2').inner_text()
    assert seen == {'mulliken': '7.54', 'allred': '3.5', 'allen': '3.61', 'rahm': '18.6', 'oganov': '3.78'}
    n = page.evaluate("Object.fromEntries(['en','enM','enAR','enAL','enRA','enTO'].map(k=>[k,TEST.E.filter(e=>e[k]!=null).length]))")
    assert n == {'en': 100, 'enM': 103, 'enAR': 102, 'enAL': 72, 'enRA': 96, 'enTO': 118}
    label = {'en': 'On other scales', 'hu': 'Más skálákon'}[lang]
    assert page.locator('.props dt', has_text=label).count() == 1
    core = open_page('#oxygen&view=en&level=core', lang)
    assert core.locator('[data-ens]').count() == 0 and core.locator('.props dt', has_text=label).count() == 0
    link = open_page('#zinc&view=en&level=higher&scale=rahm', lang)
    assert link.locator('[data-ens]').input_value() == 'rahm' and 'question=20' in link.get_attribute('.ql a', 'href')


def test_pauling_against_allen(open_page):
    page = open_page('#gold&view=scat&question=20&level=higher')
    d = page.evaluate("TEST.E.filter(e=>e.en!=null&&e.enAL!=null).map(e=>[e.s,e.enAL-e.en])")
    assert len(d) == 69 == page.locator('#ana svg g[data-z]').count()
    assert .48 < sum(abs(x) <= .1001 for s, x in d) / 69 < .53 and .73 < sum(abs(x) <= .2001 for s, x in d) / 69 < .79
    assert {s for s, x in d if x < -.5} == set('W Rh Mo Ru Au Pd Pt Os Ir'.split())


def test_the_filter_keeps_only_the_chosen_groups(open_page):
    """Two choices from the Advanced level: the grouping, then its groups. Chart, count, table, export and link follow."""
    page = open_page('#iron&view=scat&question=4&level=core')
    assert not page.query_selector('#anf')
    page = open_page('#iron&view=scat&question=4&level=higher')
    everything = page.evaluate(DRAWN)[0]
    page.select_option('#anf', 'blk')
    page.wait_for_selector('#anv2')
    assert page.evaluate(DRAWN)[0] == everything  # nothing chosen yet, nothing hidden
    page.check('#anv2')
    page.check('#anv0')
    page.wait_for_function("location.hash.includes('filter=blk:0.2')")
    z = page.evaluate("[...document.querySelectorAll('#ana svg g[data-z]')].map(g=>+g.dataset.z)")
    assert z and set(page.evaluate("z=>z.map(i=>TEST.E[i-1].block)", z)) == {'s', 'd'}
    assert page.evaluate(DRAWN)[1] == len(z) < everything
    assert page.get_attribute('#ana .xf', 'open') is not None
    page.mouse.click(5, 5)
    page.wait_for_function("!document.querySelector('#ana .xf').open")
    # the filter stays with the next question and goes with the button
    page.evaluate(SET, ['anq', '9'])
    assert 'filter=blk:0.2' in page.evaluate('location.hash')
    page.click('#anfs')
    page.click('[data-a=fclear]')
    page.wait_for_function("!location.hash.includes('filter')")


def test_every_filter_group_draws(open_page):
    page = open_page('#iron&view=scat&question=4&level=higher')
    bad = []
    for k in page.evaluate(OPTIONS, 'anf')[1:]:
        page.evaluate(SET, ['anf', k])
        assert page.locator('#ana .xf label').count() > 1, k
        for i in page.evaluate("[...document.querySelectorAll('#ana .xf input')].map(n=>n.value)"):
            page.evaluate("k=>{location.hash='#iron&view=scat&question=4&level=higher&filter='+k}", f'{k}:{i}')
            page.wait_for_function("i=>document.getElementById('anv'+i)?.checked", arg=i)
            drawn, counted, broken = page.evaluate(DRAWN)
            if broken or (drawn > 3 and drawn != counted) or (drawn == 0 and 'No element' not in page.text_content('#ana svg')):
                bad.append((k, i, drawn, counted))
    assert not bad
    # a broken link is ignored
    page = open_page('#iron&view=scat&question=4&level=higher&filter=blk:99')
    assert page.evaluate(DRAWN)[0] > 80 and page.evaluate("document.getElementById('anf').value") == ''


def test_electronegativity_names_its_scale_and_unit(open_page):
    page = open_page('#gold&view=en&level=higher')
    value = "()=>[...document.querySelectorAll('dt')].filter(d=>!d.closest('#about')).filter(d=>d.textContent.startsWith('Electronegativity')).map(d=>[d.textContent,d.nextElementSibling.textContent])"
    assert page.evaluate(value) == [['Electronegativity (Pauling)', '2.54 √eV']]
    text = page.text_content('.ensl')
    assert text.count('Pauling units') == 2 and text.count('no unit') == 1 and text.count(' eV') == 2
    assert open_page('#gold&view=en&level=core').evaluate(value) == [['Electronegativity', '2.54']]
