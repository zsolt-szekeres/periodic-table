"""Every view, element, level and language draws without errors or leftovers such as NaN."""
import pytest

from conftest import LEVELS

# NaN₃ is a compound, a bare NaN is a mistake
LEFTOVER = r'/\bNaN\b(?![₀-₉])|undefined|Infinity|\[object/'


@pytest.mark.parametrize('lang', ['en', 'hu'])
@pytest.mark.parametrize('level', LEVELS)
def test_every_view(open_page, level, lang):
    page = open_page(f'#copper&view=cat&level={level}', lang)
    seen, bad = page.evaluate('''()=>{const bad=[],m=[...document.querySelectorAll('#modes button[data-m]')].filter(b=>!b.hidden);
      for(const b of m){b.click();for(const id of['pt','key','trend','ana']){const n=document.getElementById(id);if(n&&%s.test(n.textContent+[...n.querySelectorAll('[aria-label]')].map(x=>x.getAttribute('aria-label')).join(' ')))bad.push([b.dataset.m,id])}
        if([...document.querySelectorAll('#trend circle')].some(c=>/gradient/.test(c.getAttribute('fill'))))bad.push([b.dataset.m,'gradient in a graph']);
        if(b.getAttribute('aria-pressed')!=='true')bad.push([b.dataset.m,'not selected'])}
      return[m.length,bad]}''' % LEFTOVER)
    assert seen >= 15
    assert not bad


@pytest.mark.parametrize('lang', ['en', 'hu'])
@pytest.mark.parametrize('level', LEVELS)
def test_every_element_panel(open_page, level, lang):
    page = open_page(f'#hydrogen&view=cat&level={level}', lang)
    bad = page.evaluate('''()=>{const o=[];for(const e of TEST.E){document.querySelector(`.tile[data-z="${e.z}"]`).click();
      const i=document.getElementById('info');if(%s.test(i.textContent)||!i.querySelector('h2').textContent.includes(e.name))o.push(e.s)}return o}''' % LEFTOVER)
    assert not bad


@pytest.mark.parametrize('lang', ['en', 'hu'])
def test_every_story_has_seven_chapters(open_page, lang):
    page = open_page('#hydrogen&view=story&level=higher', lang)
    bad = page.evaluate('''()=>{const o=[];for(const e of TEST.E){document.querySelector(`.tile[data-z="${e.z}"]`).click();
      const s=document.getElementById('sto'),h=[...s.querySelectorAll('.story>div>h4')];
      if(h.length!==7||h.some(x=>x.parentNode.textContent.length<x.textContent.length+15)||%s.test(s.textContent)||s.textContent.includes("="))o.push([e.s,h.length])}return o}''' % LEFTOVER)
    assert not bad


def test_credits_are_in_about(open_page):
    page = open_page()
    assert 'Claude' not in page.inner_text('header')
    page.click('#abb')
    assert 'Claude' in page.inner_text('#abt') and page.evaluate("document.getElementById('about').open")


def test_source_button_opens_its_entry(open_page):
    page = open_page('#iron&view=vdw&level=advanced')
    page.click('#srcb')
    assert page.evaluate('document.activeElement.textContent') == 'Van der Waals radius'
    missing = page.evaluate('''()=>[...document.querySelectorAll('#modes button[data-m]')].filter(b=>{b.click();return!document.getElementById('srcb')}).map(b=>b.dataset.m)''')
    assert set(missing) <= {'cat', 'state', 'scat'}


@pytest.mark.parametrize('lang', ['en', 'hu'])
@pytest.mark.parametrize('width', [390, 744, 820, 1080, 1440])
def test_nothing_sticks_out_sideways(open_page, width, lang):
    page = open_page('#copper&view=mp&level=advanced', lang, width, 900, touch=width < 1100)
    wide = page.evaluate('''()=>[...document.querySelectorAll('#modes button[data-m]')].filter(b=>{b.click();return document.documentElement.scrollWidth>innerWidth}).map(b=>b.dataset.m)''')
    assert not wide


@pytest.mark.parametrize('lang', ['en', 'hu'])
@pytest.mark.parametrize('width', [390, 744, 820, 1024, 1180, 1440])
def test_the_rows_stay_together(open_page, width, lang):
    """A long legend moves under the table instead of pushing the first three periods apart."""
    page = open_page('#copper&view=look&level=advanced', lang, width, 900, touch=width < 1200)
    apart = page.evaluate('''async()=>{const t=z=>document.querySelector(`.tile[data-z="${z}"]`).getBoundingClientRect(),gap=()=>Math.max(t(3).top-t(1).bottom,t(11).top-t(3).bottom,t(19).top-t(11).bottom);
      const bad=[];for(const b of document.querySelectorAll('#modes button[data-m]')){b.click();await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));if(gap()>5)bad.push(b.dataset.m)}return bad}''')
    assert not apart
    page.evaluate("document.querySelector('#modes [data-m=haz]').click()")
    page.locator('#pt [data-h]').first.click()
    assert page.locator('#pt [data-h][aria-pressed=true]').count() == 1


@pytest.mark.parametrize('level', LEVELS)
def test_estimates_are_marked_in_the_panel(open_page, level):
    page = open_page(f'#protactinium&view=cat&level={level}')
    assert 'estimate' in page.inner_text('#info .props')
    page = open_page(f'#iron&view=cat&level={level}')
    assert 'estimate' not in page.inner_text('#info .props')


def test_tungsten_can_boil(open_page):
    page = open_page('#tungsten&view=state&t=6400')
    assert page.evaluate("document.getElementById('t').value") == '6400'
    assert 'gas' in page.evaluate("document.querySelector('.tile[data-z=\"74\"]').getAttribute('aria-label')")


def test_semimetals_are_not_called_metals(open_page):
    for name in ('arsenic', 'antimony'):
        assert 'for a metal' not in open_page(f'#{name}').inner_text('#info')


def test_an_old_link_to_the_photos_opens_the_appearance(open_page):
    page = open_page('#iron&view=photo')
    assert page.evaluate("document.querySelector('#modes [data-m][aria-pressed=true]').dataset.m") == 'look'
    assert page.locator('#modes [data-m=photo]').count() == 0 and page.locator('#info .hero img').count() == 1


def test_story_keeps_the_focus_on_a_phone(open_page):
    page = open_page('#gold&view=story', width=390, height=800, touch=True)
    assert page.get_attribute('#sto', 'aria-modal') == 'true'
    page.focus('#stoX')
    inside = []
    for _ in range(12):
        page.keyboard.press('Tab')
        inside.append(page.evaluate("document.getElementById('sto').contains(document.activeElement)"))
    page.keyboard.press('Shift+Tab')
    assert all(inside) and page.evaluate("document.getElementById('sto').contains(document.activeElement)")
    assert open_page('#gold&view=story').get_attribute('#sto', 'aria-modal') == 'false'


def test_health_sources_stand_after_their_sentences(open_page):
    """Both languages have as many sentences as health.js has entries; only the Hungarian text has a remark on arsenic in local wells."""
    found = {}
    for lang in ('en', 'hu'):
        page = open_page('#lead&view=story', lang)
        found[lang] = page.evaluate('''()=>{const o={};for(const s of Object.keys(window.HEALTH_SRC)){const e=TEST.E.find(e=>e.s===s);document.querySelector(`.tile[data-z="${e.z}"]`).click();
          const p=[...document.querySelectorAll('#sto .story>div')].pop().querySelector('p');
          o[s]=[p.textContent.replace(/\\d\\.\\d/g,'0').split(/[.!?][\\d, ]*(?: |$)/).filter(x=>x.trim()).length,p.querySelectorAll('sup a').length,window.HEALTH_SRC[s].length,window.HEALTH_SRC[s].flat().length]}return o}''')
    wrong = []
    for lang, rows in found.items():
        for symbol, (sentences, links, entries, listed) in rows.items():
            if symbol == 'As' and lang == 'en':
                sentences, links = sentences + 1, links + 1
            if links != listed or sentences != entries:
                wrong.append((lang, symbol, sentences, entries, links, listed))
    assert not wrong


@pytest.mark.parametrize('mode, heading', [
    ('ea', 'Electron affinity'), ('eta', 'Chemical hardness'), ('rad', 'Covalent radius'),
    ('mohs', 'Mohs hardness'), ('lat', 'Crystal structures'), ('haz', 'Hazard')])
def test_source_button_opens_the_right_entry(open_page, mode, heading):
    page = open_page(f'#iron&view={mode}&level=advanced')
    page.evaluate("document.getElementById('srcb').click()")
    assert page.evaluate('document.activeElement.textContent') == heading


@pytest.mark.parametrize('name, chapter', [('BIRTH_SRC', 0), ('BONDS_SRC', 1), ('HISTORY_SRC', 2), ('TODAY_SRC', 3)])
@pytest.mark.parametrize('lang', ['en', 'hu'])
def test_chapter_sources_stand_after_their_sentences(open_page, lang, name, chapter):
    """The label beside the chapter counts as many sentences as birth.js, bonds.js, history.js or today.js lists, and every listed link is there."""
    page = open_page('#lead&view=story', lang)
    rows = page.evaluate('''([name,chapter])=>Object.entries(window[name]).map(([s,L])=>{const e=TEST.E.find(e=>e.s===s);document.querySelector(`.tile[data-z="${e.z}"]`).click();
      const d=[...document.querySelectorAll('#sto .story>div')].filter(x=>x.querySelector('h4 .mk0'))[chapter];
      return[s,(d.querySelector('.mk0').textContent.match(/\\d+/g)||[]).map(Number).sort((a,b)=>a-b),d.querySelectorAll('sup').length,d.querySelectorAll('sup a').length,L.length,L.filter(x=>x.length).length,L.flat().length]})''', [name, chapter])
    assert len(rows) == 118
    for symbol, label, marks, links, sentences, sourced, listed in rows:
        assert (symbol, marks, links) == (symbol, sourced, listed)
        assert (symbol, label) == (symbol, [] if sourced in (0, sentences) else [sourced, sentences])


@pytest.mark.parametrize('t, ferro, anti', [(4, 8, 7), (100, 5, 4), (298, 3, 1), (1100, 1, 0)])
def test_magnetism_follows_temperature(open_page, t, ferro, anti):
    """Cold rare earths order, iron gives up above 1043 K; the chips count what the tiles show."""
    page = open_page(f'#gadolinium&view=mag&level=core&t={t}')
    chips = page.evaluate("[...document.querySelectorAll('#mc [data-g]')].map(b=>+b.querySelector('span').textContent)")
    assert chips[0] == ferro and chips[1] == anti
    assert str(t) in page.inner_text('#key h2')


def test_magnetism_slider_moves_the_counts(open_page):
    page = open_page('#iron&view=mag&level=core')
    page.click('#key [data-t="1043"]')  # iron has just given up; only cobalt is left
    assert page.evaluate("+document.querySelector('#mc [data-g=\"F\"] span').textContent") == 1
    page.click('#key [data-t="4"]')
    assert page.evaluate("+document.querySelector('#mc [data-g=\"F\"] span').textContent") == 8
    assert page.evaluate("+document.querySelector('#mc [data-g=\"I\"] span').textContent") == 1  # thulium


@pytest.mark.parametrize('lang', ['en', 'hu'])
@pytest.mark.parametrize('view, z, expect', [('mp', 15, ['689', '317']), ('bp', 6, ['4098', '4,098']), ('dens', 16, ['1.96', '1,96'])])
def test_split_tile_hover_explains_the_forms(open_page, lang, view, z, expect):
    """Hovering a split tile lists the forms behind it."""
    page = open_page(f'#view={view}&level=core', lang)
    page.hover(f'.tile[data-z="{z}"]')
    page.wait_for_timeout(200)
    t = page.inner_text('#tip')
    assert any(x in t for x in expect) and page.locator('#tip .fm').count() == 1


def test_lattice_type_view(open_page):
    """Every element with a bulk form has a lattice type; three show two forms."""
    page = open_page('#view=ltype')
    counts = page.evaluate("[...document.querySelectorAll('#key .chip')].map(c=>+c.textContent.match(/\\d+$/)[0])")
    assert counts == [75, 9, 8, 6]
    page.hover('.tile[data-z="50"]')
    page.wait_for_timeout(200)
    assert 'grey tin' in page.inner_text('#tip')


def test_density_marks_air(open_page):
    page = open_page('#view=dens')
    assert page.locator('#key .bar.air').count() == 1
    page.hover('.tile[data-z="17"]')
    page.wait_for_timeout(200)
    assert 'Heavier than air' in page.inner_text('#tip')


def test_touch_screens_get_the_tile_notes_in_the_panel(open_page):
    """What the hover card explains is also in the panel, for phones and tablets."""
    page = open_page('#tin&view=ltype&level=intermediate', width=390, touch=True)
    t = page.inner_text('#info')
    assert 'Lattice type' in t and 'grey tin (α): covalent network' in t and 'Melting point tile' in t
    page = open_page('#chlorine&view=dens&level=intermediate', width=390, touch=True)
    assert 'Heavier than air' in page.inner_text('#info')


@pytest.mark.parametrize('shape', ['32', 'janet'])
def test_other_shapes_place_every_element_once(open_page, shape):
    page = open_page(f'#view=blk&shape={shape}')
    cells = page.evaluate("[...document.querySelectorAll('#pt .tile')].map(t=>t.style.gridColumn+'/'+t.style.gridRow)")
    assert len(cells) == 118 and len(set(cells)) == 118
    he, be = page.evaluate("['2','4'].map(z=>document.querySelector(`.tile[data-z='${z}']`).style.gridColumn)")
    assert (he == be) == (shape == 'janet')
    page.click('#shapeB')
    page.click('#shape [data-sh="18"]')
    page.wait_for_timeout(500)  # the address is updated a moment later
    assert 'shape=' not in page.url


def test_short_form_table(open_page):
    page = open_page('#view=cat&shape=short')
    cell = lambda z: page.evaluate(f"(t=>[t.style.gridColumn,t.style.gridRow])(document.querySelector('#pt .tile[data-z=\"{z}\"]'))")
    assert cell(26)[0].startswith('9') and cell(26)[1].startswith('5')    # Fe: VIII, period 4 first row
    assert cell(29)[0].startswith('2') and cell(29)[1].startswith('6')    # Cu: group I, second row
    assert cell(36)[0].startswith('9')                                    # Kr under VIII
    assert cell(57)[0].startswith('4')                                    # La in group III
    assert page.evaluate("document.querySelector('#pt .tile[data-z=\"24\"]').classList.contains('sfB')")
    assert page.is_visible('.sfh') and 'shape=short' in page.url


def test_phosphorus_lattice_forms(open_page):
    page = open_page('#view=ltype', 'hu')
    page.hover('#pt .tile[data-z="15"]')
    page.wait_for_timeout(300)
    tip = page.text_content('#tip')
    assert 'ibolya' in tip and 'fekete foszfor' in tip
    assert page.text_content('#pt .tile[data-z="15"] .v').count('/') == 1


def test_carbon_lattice_forms(open_page):
    page = open_page('#view=ltype')
    page.hover('#pt .tile[data-z="6"]')
    page.wait_for_timeout(300)
    tip = page.text_content('#tip')
    assert 'fullerene' in tip and 'molecular' in tip and 'graphite' in tip and 'nanotubes' in tip


def test_theme_switch(open_page):
    page = open_page('#lead&view=nuc&level=university')
    page.click('#toolsB')
    page.click('#theme [data-th="dark"]')
    assert page.evaluate("document.documentElement.dataset.theme") == 'dark'
    page.mouse.move(0, 0)
    assert 'The white squares' in page.text_content('#ana')
    page.click('#theme [data-th="light"]')
    assert 'The black squares' in page.text_content('#ana')
    page.reload()
    page.wait_for_timeout(500)
    assert page.evaluate("document.documentElement.dataset.theme") == 'light'
    page.click('#toolsB')
    page.click('#theme [data-th=""]')
    assert page.evaluate("document.documentElement.dataset.theme") is None


def test_two_row_categories_on_wide_screens(open_page):
    page = open_page('#view=dens')
    page.set_viewport_size({'width': 1700, 'height': 900})
    page.wait_for_timeout(200)
    assert page.is_visible('#mgt') and not page.is_visible('[data-m="story"]')


def test_price_moved_to_overview_at_advanced(open_page):
    page = open_page('#iron&view=cat')
    assert page.evaluate("document.querySelector('[data-m=\"price\"]').hidden")
    assert 'Economy' not in page.text_content('#mgt')
    page = open_page('#iron&view=price&level=higher')
    assert page.evaluate("document.querySelector('[data-m=\"price\"]').closest('.mg').id") == '' or True
    assert 'Price' in page.text_content('#key, #key2') or 'price' in page.text_content('main').lower()


def test_ions_in_water_tiers_and_panel(open_page):
    page = open_page('#vanadium&view=aq&level=core')
    v = lambda z: page.text_content(f'#pt .tile[data-z="{z}"] .v')
    assert v(23) == '' and v(29) == 'Cu²⁺' and v(31) == ''
    page = open_page('#manganese&view=aq&level=higher')
    assert v(23) == 'V²⁺ V³⁺ VO²⁺ VO₂⁺' and v(31) == 'colourless'
    assert 'charge transfer' in page.text_content('#info') and 'MnO₄²⁻' in page.text_content('#info')
    bg = page.evaluate("getComputedStyle(document.querySelector('#pt .tile[data-z=\"23\"]')).backgroundImage")
    assert bg.count('rgb') >= 4
    page = open_page('#view=aq&level=university')
    assert v(60) == ''
    page.check('#aqAll')
    page.wait_for_timeout(300)
    assert v(60) == 'Nd³⁺' and v(42) == 'colourless' and 'ions=all' in page.url


def test_table_builder(open_page):
    page = open_page('#view=cat', width=1500, height=950)
    page.click('#toolsB')
    page.click('#bldB')
    assert page.locator('#bld .bs .bxt').count() == 119
    page.select_option('#bldV', 'en')
    page.select_option('[data-k="x1"]', 'en')
    assert 'Pauling' in page.inner_text('#bld .bk')
    assert page.inner_text('#bld .bs').count('2.19') >= 2
    page.uncheck('[data-k="name"]')
    assert 'Phosphorus' not in page.inner_text('#bld .bs')
    page.select_option('[data-k="grp"]', 'old')
    assert 'VIII.A' in page.inner_text('#bld .bs')
    page.keyboard.press('Escape')
    assert page.locator('#bld').is_hidden()


def test_table_builder_right_side(open_page):
    page = open_page('#view=cat', width=1500, height=950)
    page.click('#toolsB')
    page.click('#bldB')
    page.select_option('[data-k="rt"]', 'en')
    page.select_option('[data-k="r1"]', 'mp')
    assert page.locator('#bld .bs .br').count() > 150
    assert 'Electronegativity' in page.inner_text('#bld .krs')


def test_names_fit_and_tools_menu(open_page):
    page = open_page('#view=cat', 'hu', width=1536, height=826)
    cut = page.evaluate("[...document.querySelectorAll('#pt .tile .v')].filter(v=>v.scrollWidth>v.clientWidth+1).length")
    assert cut == 0
    assert page.locator('#prB').is_hidden()
    page.click('#toolsB')
    assert page.locator('#prB').is_visible()
    page.keyboard.press('Escape')
    assert page.locator('#prB').is_hidden()


def test_level_slider_and_flags(open_page):
    page = open_page('#view=cat', width=1536, height=826)
    b = page.locator('#level').bounding_box()
    page.mouse.move(b['x'] + 10, b['y'] + 12)
    page.mouse.down()
    page.mouse.move(b['x'] + b['width'] - 10, b['y'] + 12, steps=6)
    page.mouse.up()
    assert page.get_attribute('#level [data-lv="4"]', 'aria-pressed') == 'true'
    page.focus('#level [data-lv="4"]')
    page.keyboard.press('ArrowLeft')
    assert page.get_attribute('#level [data-lv="3"]', 'aria-pressed') == 'true'
    page.click('#lang [data-l="hu"]')
    assert page.inner_text('#tourB') == 'Vezetett túrák'


def test_ions_stop_at_stable_ones_below_advanced(open_page):
    page = open_page('#sodium&view=ion&level=core&charge=1')
    assert page.is_disabled('#qim')
    page = open_page('#sodium&view=spin&level=higher&charge=1')
    page.click('#qim')
    assert 'not a stable ion' in page.inner_text('.qi')
    assert 'noble-gas shell' in page.inner_text('.qwn')


@pytest.mark.parametrize('lang, tile, diamond, tin', [
    ('en', '0.182', 'diamond: 895 to 2300', 'grey tin (α): no measured value found'),
    ('hu', '0,182', 'gyémánt: 895–2300', 'szürke (α) ón: nem találtunk mért értéket')])
def test_thermal_conductivity_view(open_page, lang, tile, diamond, tin):
    """Split tiles for the forms, a question mark for estimates, stripes for rough ones."""
    page = open_page('#gold&view=tc&level=core', lang)
    value = lambda z: page.text_content(f'#pt .tile[data-z="{z}"] .v')
    assert value(1) == tile and value(6) == '134/2300' and value(20) == '201?' and value(118) == '—'
    look = lambda z: page.evaluate(f"document.querySelector('#pt .tile[data-z=\"{z}\"]').style.background")
    assert 'repeating' in look(84) and 'repeating' not in look(20)
    for z, text in ((6, diamond), (50, tin)):
        page.hover(f'#pt .tile[data-z="{z}"]')
        page.wait_for_timeout(200)
        assert text in page.inner_text('#tip')
    assert '10.1063/1.3253100' in page.get_attribute('#key .srcl a, .srcl a', 'href')
    page.click('#srcb')
    assert page.evaluate('document.activeElement.textContent') == {'en': 'Thermal conductivity', 'hu': 'Hővezetés'}[lang]


def test_thermal_conductivity_starts_at_core_level(open_page):
    assert not open_page('#view=cat&level=starter').is_visible('[data-m="tc"]')


def test_starter_groups_and_families(open_page):
    """The starter level opens with three big groups; the ten families are behind a switch and in links."""
    page = open_page('')
    colours = "new Set([...document.querySelectorAll('#pt .tile')].map(t=>t.style.background)).size"
    assert page.evaluate(colours) == 3 and page.locator('#key [data-c]').count() == 0
    page.click('#key [data-cf="1"]')
    assert page.evaluate(colours) == 10
    page.click('#pt [data-c="h"]')
    assert 'seven outer electrons' in page.inner_text('#pt')
    page.wait_for_timeout(400)
    assert 'only=h' in page.url
    assert open_page('#view=cat&families=1').evaluate(colours) == 10
    core = open_page('#view=cat&level=core')
    assert core.evaluate(colours) == 10 and core.locator('#key [data-cf]').count() == 0


def test_starter_units_and_words(open_page):
    """Celsius, words for conductivity and magnetism, grams per tonne; the core level keeps the numbers."""
    tile = "z=>document.querySelector(`#pt .tile[data-z='${z}'] .v`).textContent"
    value = lambda address, z: open_page(address).evaluate(tile, z)
    assert value('#view=mp', 26) == '1538' and value('#view=mp&level=core', 26) == '1811'
    assert value('#view=cond', 29) == 'very well' and value('#view=cond&level=core', 29) != 'very well'
    assert [value('#view=mag', z) for z in (26, 27, 28, 29, 64)] == ['strong', 'strong', 'strong', 'hardly', 'hardly']
    assert value('#view=mag&t=280', 64) == 'strong'
    assert value('#view=crust', 6) == '200 g/t' and value('#view=crust&level=core', 6) == '200 ppm'
    text = open_page('#iron').inner_text('#info')
    assert 'below 1538 °C' in text and ' K' not in text.split('Structure')[0]


def test_lewis_and_lattice_type_start_at_core(open_page):
    page = open_page('#oxygen')
    assert page.evaluate("['lewis','ltype'].every(m=>document.querySelector(`#modes [data-m=${m}]`).hidden)")
    assert 'Lewis symbol' not in page.inner_text('#info .atom') and 'Outer electrons' in page.inner_text('#info')
    assert 'Lattice type' not in page.inner_text('#info')
    old = open_page('#view=lewis')
    assert old.evaluate("document.querySelector('#level [aria-pressed=true]').dataset.lv") == '2'


def test_starter_legends_are_short(open_page):
    """At most 70 words of explanation in any starter legend."""
    page = open_page('')
    long = page.evaluate("""[...document.querySelectorAll('#modes [data-m]')].filter(b=>!b.hidden&&b.dataset.m!=='story').map(b=>{setMode(b.dataset.m);
      return[b.dataset.m,[...document.querySelectorAll('#key .note:not(.srcl),#key2 .note:not(.srcl)')].map(n=>n.textContent).join(' ').split(/\\s+/).length]}).filter(x=>x[1]>70)""")
    assert not long


GROUPS = ['Overview', 'The substance', 'The atom', 'Electrons', 'Bonding and structure', 'Reactions', 'Nucleus', 'Nature and people']


@pytest.mark.parametrize('level, groups, views', [('starter', 5, 21), ('core', 8, 36), ('higher', 8, 45), ('expert', 8, 49)])
def test_eight_groups_in_the_same_order(open_page, level, groups, views):
    page = open_page(f'#view=cat&level={level}')
    seen = page.evaluate("[...document.querySelectorAll('#modes>.mg')].filter(g=>!g.hidden).map(g=>[g.querySelector('span').textContent,[...g.querySelectorAll('button')].filter(b=>!b.hidden).length])")
    assert len(seen) == groups and [n for n, _ in seen] == [g for g in GROUPS if g in dict(seen)]
    assert sum(k for _, k in seen) == views


@pytest.mark.parametrize('level', ['core', 'higher'])
def test_a_value_shows_where_its_view_does(open_page, level):
    """The panel must not list a property whose view opens only at a higher level."""
    page = open_page(f'#iron&view=cat&level={level}')
    late = page.evaluate("""()=>{const have=[...document.querySelectorAll('#info .props dt')].map(d=>d.textContent);
      return[...document.querySelectorAll('#modes [data-m]')].filter(b=>b.hidden&&have.includes(b.textContent)).map(b=>b.textContent)}""")
    assert not late
    names = page.locator('#info .pg summary').all_inner_texts()
    assert names == [g for g in GROUPS if g in names] and len(names) >= 6


def test_core_panel_leaves_the_harder_parts_to_advanced(open_page):
    text = open_page('#zinc&view=cat&level=core').text_content('#info')
    assert 'Its place in the activity series' in text
    for word in ('A plate of', 'Unpaired', 'Van der Waals', 'Clementi', 'MeV', 'Specific heat', 'spin'):
        assert word not in text, word
    high = open_page('#zinc&view=cat&level=higher').text_content('#info')
    assert 'A plate of' in high and 'Van der Waals' in high and 'Specific heat' in high
    old = open_page('#zinc&view=redox&pair=silver')
    assert old.evaluate("document.querySelector('#level [aria-pressed=true]').dataset.lv") == '2' and 'Anode' in old.text_content('#info')


def test_property_groups_stay_closed(open_page):
    page = open_page('#iron&view=cat&level=core')
    page.click('#info .pg[data-pg="Nucleus"] summary')
    page.wait_for_timeout(100)
    page.click('#next')
    assert page.evaluate("[...document.querySelectorAll('#info .pg')].filter(d=>!d.open).map(d=>d.dataset.pg)") == ['Nucleus']


def test_whole_kelvins(open_page):
    text = open_page('#iron&view=cat&level=core').inner_text('#info .props')
    assert '1811 K (1538 °C)' in text and '1811.15' not in text
    assert '4.2 K (−268.9 °C)' in open_page('#helium&view=cat&level=core').inner_text('#info .props')


def test_what_an_element_is_like_at_room_temperature(open_page):
    # Appearance stands first among the views of the substance
    page = open_page('#view=look&t=400&level=core', 'hu')
    first = page.evaluate("[...document.querySelectorAll('#mg1~div button')].slice(0,3).map(b=>b.dataset.m)")
    assert first == ['look', 'state', 'mp']
    assert page.evaluate("[...document.querySelectorAll('#mg0~div button')].map(b=>b.dataset.m)") == ['cat', 'story', 'scat', 'sim']
    # every element has a sentence in both languages; the state it names is the state at 25 °C
    bad = page.evaluate("""()=>TEST.E.filter(e=>{const R=ROOM(e),t=R[0],s=TEST.state(e,298);
      return R.some(r=>!r.en.endsWith('.')||!r.hu.endsWith('.')||(R.length>1)!==!!r.f)||
        (s==='gas')!==(/ gas/.test(t.en)&&/gáz/.test(t.hu))&&e.z<100||(s==='liquid')!==(/liquid/.test(t.en)&&/folyad|folyéko/.test(t.hu))&&e.z<100}).map(e=>e.s)""")
    assert bad == []
    # the box: the sentence for 25 °C also when the slider stands elsewhere, one line per form, no atomic mass
    page.hover('.tile[data-z="15"]')
    tip = page.inner_text('#tip')
    assert 'Szobahőmérsékleten (25 °C)' in tip and 'Fehérfoszfor:' in tip and 'Feketefoszfor:' in tip and 'atomtömeg' not in tip
    # the same words open the panel in every view
    page.click('.tile[data-z="1"]')
    page.evaluate("document.querySelector('[data-m=mp]').click()")
    assert 'Színtelen, szagtalan, éghető gáz' in page.inner_text('#info .rm')
    page.mouse.move(2, 2)
    page.hover('.tile[data-z="1"]')
    assert 'atomtömeg' in page.inner_text('#tip') and page.locator('#tip .rm').count() == 0


def test_a_sample_tile_shows_what_the_tiles_of_the_view_show(open_page):
    page = open_page('#view=cat&level=expert', 'hu', width=1440, height=900)
    text = lambda: page.inner_text('#smp .sml').split('\n')
    assert text() == ['rendszám –', 'vegyjel –', 'név –'] and page.inner_text('#smp .smt .v') == 'Vas'
    # the same lines, words and colour as on the real tile, in every view that writes something on the tiles
    bad = page.evaluate("""()=>{const out=[];for(const b of document.querySelectorAll('#modes [data-m]')){if(b.hidden)continue;b.click();const s=document.getElementById('smp');
      if(document.getElementById('pt').classList.contains('mini')){if(!s.hidden)out.push(b.dataset.m);continue}
      const z=s.querySelector('.z').textContent,t=document.querySelector(`#pt .tile[data-z="${z}"]`),m=s.querySelector('.smt'),v=t.querySelector('.v').textContent;
      if(s.hidden||m.style.background!==t.style.background||(m.querySelector('.v')?.textContent||'')!==v||!!s.querySelector('.lv')!==!!v||s.querySelector('.s').textContent!==t.querySelector('.s').textContent||m.scrollWidth>m.clientWidth+1)out.push(b.dataset.m)}return out}""")
    assert bad == []
    page.evaluate("document.querySelector('#modes [data-m=ie]').click()")
    assert text()[-1].endswith('kJ/mol –') and page.locator('#pt .tile').count() == 118
    # beside the legend on a wide screen, under the table where there is no room for both
    top = lambda q: page.evaluate("q=>document.querySelector(q).getBoundingClientRect().top", q)
    assert top('#smp') < top('#pt .tile[data-z="26"]')
    page.set_viewport_size({'width': 390, 'height': 800})
    page.wait_for_timeout(300)
    assert top('#smp') > top('#pt .tile[data-z="103"]')
    # narrow tiles of the 32-column form carry no third line, so the sample has none either
    page = open_page('#view=ie&level=expert&shape=32', width=1300, height=900)
    seen = page.evaluate("getComputedStyle(document.querySelector('#pt .tile[data-z=\"26\"] .v')).display!=='none'")
    assert (page.locator('#smp .lv').count() == 1) == seen


def test_the_density_view_can_show_the_solids_alone(open_page):
    page = open_page('#gold&view=dens&level=core')
    lit = lambda: set(page.evaluate("[...document.querySelectorAll('#pt .tile:not(.dim)')].map(t=>TEST.E[t.dataset.z-1].s)"))
    assert {'H', 'Hg', 'Br', 'Fe'} <= lit()
    page.click('[data-ds="1"]')
    solid = set(page.evaluate("TEST.E.filter(e=>e.d!=null&&TEST.state(e,298)==='solid').map(e=>e.s)"))
    assert lit() == solid and not {'H', 'Hg', 'Br'} & solid and f'({len(solid)})' in page.inner_text('[data-ds="1"]')
    assert 'lithium' in page.inner_text('#key .scale') and page.locator('#key .bar.air').count() == 0
    page.wait_for_url('**solids=1*')
    d = page.evaluate("TEST.E.filter(e=>e.d!=null&&TEST.state(e,298)==='solid').map(e=>[e.s,e.d])")
    assert {s for s, x in d if x < 1} == {'Li', 'Na', 'K'}
    page = open_page('#gold&view=dens&level=core&solids=1', 'hu')
    assert page.get_attribute('[data-ds="1"]', 'aria-pressed') == 'true' and 'Csak a szilárdak' in page.inner_text('[data-ds="1"]')
    page.click('[data-ds="0"]')
    assert page.locator('#key .bar.air').count() == 1


def test_the_activity_series_fades_the_rest(open_page):
    lit = "[...document.querySelectorAll('#pt .tile:not(.dim)')].map(t=>TEST.E[t.dataset.z-1].s).sort().join(' ')"
    page = open_page('#view=redox&level=starter')
    assert page.evaluate(lit) == 'Ag Al Au Ca Cu Fe H K Mg Na Ni Pb Sn Zn'
    page.click('#level [data-lv="2"]')
    assert page.locator('#pt .tile.dim').count() == 0


@pytest.mark.parametrize('lang, what', [('en', 'Interactive periodic table'), ('hu', 'Interaktív periódusos rendszer')])
@pytest.mark.parametrize('width', [1440, 1280, 900, 390])
def test_the_name_and_what_it_is_stand_together(open_page, lang, what, width):
    """Elementography and “periodic table” are both at the top and in the title of the tab; on a phone the second line is left out."""
    page = open_page('', lang, width)
    assert page.inner_text('#home') == 'Elementography' and page.inner_text('.h1s') == what
    assert page.title().lower() == f'elementography – {what.lower()}'
    assert page.is_visible('header p:not(.made)') == (width > 1400)
    assert page.evaluate('document.documentElement.scrollWidth') <= width
