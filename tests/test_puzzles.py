"""Puzzles: answered by clicking tiles, in both languages."""
import pytest
from conftest import pick_kind


@pytest.mark.parametrize('lang', ['en', 'hu'])
def test_every_kind_asks_and_answers(open_page, lang):
    page = open_page('#view=cat&level=advanced', lang)
    page.click('#pzB')
    for kind in ['who', 'part', 'decay', 'rank']:
        for _ in range(8):
            pick_kind(page, kind)
            assert page.inner_text('#pz .pzq').strip()
        page.click('#pzS')
        assert page.inner_text('#pz .pzf').strip()
        if kind != 'rank':
            assert page.locator('.tile.pzok').count() == 1
    missing = page.evaluate("window.MISSING?[...window.MISSING]:[]")
    words = ('uzzle', 'clue', 'Which', 'Click', 'Property', 'nucleon', 'undergoes', 'charge', 'right', 'answer', 'Skip', 'Mixed', 'Particles', 'Decay', 'largest')
    assert not [m for m in missing if any(w in m for w in words)]


def test_ranking_marks_four_and_finishes(open_page):
    page = open_page('')
    page.click('#pzB')
    pick_kind(page, 'rank')
    marked = page.locator('.tile.pzm')
    assert marked.count() == 4
    for i in range(4):
        marked.nth(i).click()
        if page.locator('#pzN').inner_text() == 'Next puzzle':
            break
    assert page.locator('#pzN').inner_text() == 'Next puzzle'


def test_a_wrong_guess_gives_a_clue_and_the_panel_stays_closed(open_page):
    page = open_page('')
    page.click('#pzB')
    pick_kind(page, 'who')
    # an element that can never be the mystery one (they are taken from the first 86, without lanthanides)
    page.click('.tile[data-z="100"]')
    assert page.locator('#pz .pzc li').count() == 2
    assert 'Try again' in page.inner_text('#pz .pzf')
    assert page.evaluate("!location.hash.includes('fermium')")


def test_beginner_sees_only_beginner_kinds(open_page):
    page = open_page('')
    page.click('#pzB')
    kinds = page.locator('#pzK option').evaluate_all("b=>b.map(x=>x.value)")
    assert kinds == ['mix', 'who', 'rank', 'last', 'tf', 'give', 'iam', 'phase', 'ab']
    assert 'higher levels' in page.inner_text('#pz')


def test_legend_links_to_a_pattern_question(open_page):
    page = open_page('#view=mp')
    page.click('.ql a')
    page.wait_for_timeout(500)
    assert 'question=5' in page.url and 'level=core' in page.url


def test_print_dialog_and_svg(open_page):
    page = open_page('#view=dens', 'hu')
    page.click('#toolsB')
    page.click('#prB')
    assert page.is_visible('#prd')
    with page.expect_download() as d:
        page.click('#prSvg')
    svg = open(d.value.path(), encoding='utf8').read()
    assert svg.startswith('<svg') and '>Os<' in svg and 'Sűrűség' in svg
    page.check('input[value="blank"]')
    with page.expect_download() as d:
        page.click('#prSvg')
    svg = open(d.value.path(), encoding='utf8').read()
    assert '>Os<' not in svg and '>76<' in svg and 'Név' in svg
    page.click('#prX')
    page.click('#toolsB')
    page.click('#projB')
    assert page.evaluate("document.body.classList.contains('proj')")
    assert not page.is_visible('aside#info')
    missing = page.evaluate('[...(window.MISSING||[])]')
    assert not [k for k in missing if 'print' in k.lower() or k in ('Projector', 'Blank worksheet', 'Download SVG', 'Close')]


def test_panel_sections_fold(open_page):
    page = open_page('#iron&view=dens&level=intermediate')
    shut = lambda: page.evaluate("[...document.querySelectorAll('#info>section.shut')].map(n=>n.classList[1])")
    assert set(shut()) == {'lattice', 'quantum', 'oxid', 'redox', 'iso'}
    page.click('.sn button[data-s=oxid]')
    assert 'oxid' not in shut() and page.is_visible('#info section.oxid .oxr')
    page.click('#info section.iso h3 .sx')
    page.click('#next')
    assert 'iso' not in shut() and 'oxid' not in shut()
    page2 = open_page('#iron&view=ox&level=intermediate')
    assert 'oxid' not in page2.evaluate("[...document.querySelectorAll('#info>section.shut')].map(n=>n.classList[1])")


def test_four_levels_and_old_links(open_page):
    page = open_page('#iron&view=cat&level=intermediate')
    assert page.get_attribute('#level [data-lv="3"]', 'aria-pressed') == 'true'
    page = open_page('#iron&view=cat&level=core')
    hid = lambda m: page.evaluate(f"document.querySelector('[data-m=\"{m}\"]').hidden")
    assert hid('lat') and not hid('ox')
    assert 'Electron affinity' not in page.inner_text('#info')
    page = open_page('#iron&view=cat&level=higher')
    hid = lambda m: page.evaluate(f"document.querySelector('[data-m=\"{m}\"]').hidden")
    assert not hid('lat') and hid('rel')
    assert 'Electron affinity' in page.inner_text('#info')
    page = open_page('#iron&view=cat&level=university', 'hu')
    assert not page.evaluate("document.querySelector('[data-m=\"rel\"]').hidden")
    assert 'Profi' in page.get_attribute('#level [data-lv="4"]', 'title')


def test_orbital_view_shows_valence_shell(open_page):
    page = open_page('#view=blk&level=core')
    v = page.evaluate("[26,24,46,31,64,103].map(z=>document.querySelectorAll('#pt .tile')[z-1].querySelector('.v').textContent)")
    assert v == ['3d⁶4s²', '3d⁵4s¹', '4d¹⁰', '4s²4p¹', '4f⁷5d¹6s²', '7s²7p¹']


def test_heaviest_configurations_are_marked(open_page):
    page = open_page('#nobelium&view=blk&level=core')
    assert 'confirmed the 7s²' in page.text_content('#info')
    page = open_page('#oganesson&view=blk&level=core')
    assert 'Calculated, not measured' in page.text_content('#info')
    st = page.evaluate("z=>getComputedStyle(document.querySelector(`#pt .tile[data-z='${z}'] .v`)).fontStyle", 118)
    assert st == 'italic'
    assert page.evaluate("getComputedStyle(document.querySelector(`#pt .tile[data-z='102'] .v`)).fontStyle") == 'normal'


def test_textbook_quick_wins(open_page):
    page = open_page('#view=crust')
    page.click('[data-ca="1"]')
    page.wait_for_timeout(300)
    assert 'by=atoms' in page.url
    v = page.evaluate("document.querySelector('#pt .tile[data-z=\"1\"] .v').textContent")
    assert '%' in v
    page = open_page('#view=flame', 'hu')
    assert page.text_content('#pt .tile[data-z="3"] .v') == 'kárminvörös'
    assert not page.query_selector('.lens')
    assert page.is_visible('.ax[data-g="13"] .rn')
    page = open_page('#view=ie', 'hu')
    assert page.text_content('.lens') == 'Egy atom tulajdonsága'
    page = open_page('#view=dens')
    assert 'substance' in page.text_content('.lens') and not page.is_visible('.ax[data-g="13"] .rn')
    page = open_page('#view=cat')
    assert 'staircase' in page.text_content('main')


def test_life_view_and_new_puzzle_kinds(open_page):
    page = open_page('#view=life', 'hu')
    assert page.text_content('#pt .tile[data-z="26"] .v') == 'nyomelem'
    page = open_page('#view=cat&level=core')
    page.click('#pzB')
    assert page.locator('#pzK [value=form]').count() and not page.locator('#pzK [value=iej]').count()
    seen = set()
    for _ in range(25):
        pick_kind(page, 'ab')
        page.click('[data-ab="2"]')
        msg = page.text_content('.pzf')
        seen.add('✓' in msg)
        assert ('✓' in msg) == ('Answer: both.' in msg)
    assert seen == {True, False}
    page = open_page('#view=cat&level=higher')
    page.click('#pzB')
    for _ in range(4):
        pick_kind(page, 'iej')
        page.click('#pzS')
        assert 'outer electrons' in page.text_content('.pzf')


def test_study_card(open_page):
    page = open_page('#oxygen', 'hu')
    page.evaluate('window.print=()=>{}')
    page.click('#toolsB')
    page.click('#prB')
    page.check('input[value="card"]')
    page.click('#prGo')
    txt = page.text_content('#prC')
    assert 'Oxigén' in txt and 'g/dm³' in txt and '219 °C' in txt
    page.wait_for_function("document.querySelectorAll('#prC td p').length>2")
    page.click('#toolsB')
    page.click('#prB')
    page.check('input[value="cardb"]')
    page.click('#prGo')
    assert 'Oxigén' not in page.text_content('#prC')


def test_four_mystery_elements(open_page):
    page = open_page('#view=cat&level=higher')
    page.click('#pzB')
    pick_kind(page, 'set')
    q = page.text_content('.pzq')
    assert q.startswith('X, Y, Z and W are four different elements')
    for z in (2, 10, 18, 36):
        page.click(f'#pt .tile[data-z="{z}"]')
    assert 'X = ' in page.text_content('.pzf')


def test_flame_tiers_and_emitters(open_page):
    page = open_page('#view=flame')
    v = lambda z: page.text_content(f'#pt .tile[data-z="{z}"] .v')
    assert v(5) == 'bright green' and v(49) == '' and v(82) == ''
    assert 'ions of the salt' not in page.text_content('main')
    page = open_page('#view=flame&level=core')
    assert v(49) == 'indigo blue' and v(81) == 'pure green' and v(82) == ''
    assert 'atoms and small molecules' in page.text_content('main') and 'neutral atoms' not in page.text_content('main')
    page = open_page('#view=flame&level=higher')
    assert 'neutral atoms' in page.text_content('main')
    page.check('#flAll')
    page.wait_for_timeout(400)
    assert v(82) == 'pale green' and 'tests=all' in page.url
    assert 'electronvolt' in page.text_content('main')
    page = open_page('#copper&view=flame&level=core')
    assert 'CuCl' in page.text_content('#info')


def test_galvanic_cell_puzzle(open_page):
    page = open_page('#view=cat&level=university')
    page.click('#pzB')
    for _ in range(5):
        pick_kind(page, 'cell')
        q = page.text_content('.pzq')
        assert 'half-cells' in q
        # read the two metals and their potentials from the table data via the tooltip-free route: answer by the explanation
        page.click('#pzS')
        txt = page.text_content('#pz')
        assert 'The cathode is' in txt and 'E° =' in txt and 'ΔG°' in txt and '-' not in txt.split('E° =')[1][:30].replace('−', '')
    # play one cell right: Zn/Cu style, find the cathode from the explanation of a revealed copy is not possible, so check the engine with a known pair
    pick_kind(page, 'cell')
    assert page.is_visible('#pz .pzq b')


def test_expanded_banks(open_page):
    page = open_page('#view=cat&level=university')
    page.click('#pzB')
    qs = set()
    for _ in range(12):
        pick_kind(page, 'decay')
        qs.add(page.text_content('.pzq'))
    assert len(qs) >= 6
    periods = set()
    for _ in range(12):
        pick_kind(page, 'iej')
        q = page.text_content('.pzq')
        assert q.count('→') == 7
        periods.add(q.split('period ')[1][0])
    assert len(periods) >= 2


def test_subshell_puzzle(open_page):
    page = open_page('#view=cat&level=core')
    page.click('#pzB')
    for _ in range(10):
        pick_kind(page, 'sub')
        assert page.inner_text('#pz .pzq').strip()
    page.click('#pzS')
    assert page.inner_text('#pz .pzf').strip()
    assert page.locator('.tile.pzok').count() >= 1


def test_galvanic_cell_always_has_one_right_voltage(open_page):
    # every generated cell must offer the right E° (and ΔG°) exactly once, so a correct answer always scores
    page = open_page('#view=cat&level=university')
    bad = page.evaluate("""()=>{const out=[];for(let i=0;i<400;i++){const q=PZ_.cell();
      for(const s of q.steps.slice(2)){if(s.o.length!==new Set(s.o).size||s.a<0||!s.w.includes('= '+s.o[s.a]+'.'))out.push([s.p,s.o,s.a,s.w])}}return out.slice(0,3)}""")
    assert bad == []


def test_four_mystery_elements_accept_every_shown_oxide(open_page):
    # arsenic has an acidic and an amphoteric oxide; clues about either must count, and every puzzle must still have one answer
    page = open_page('#view=cat&level=higher')
    n = page.evaluate("()=>{let k=0;for(let i=0;i<40;i++){const q=PZ_.set();if(q.seq&&q.text.startsWith('X, Y, Z and W'))k++}return k}")
    assert n == 40
    page = open_page('#view=cat&level=university')
    why = page.evaluate("()=>{for(let i=0;i<400;i++){const q=PZ_.nuc();if(q.text.includes('20 protons and 28'))return q.why}return ''}")
    assert why == '' or 'double beta decay' in why


def test_give_take_or_share(open_page):
    """The right answer follows from the kinds of the two elements, and every step can be answered."""
    page = open_page('')
    bad = page.evaluate("""()=>{const M=e=>'aetplc'.includes(e.cat),bad=[];
      for(let i=0;i<300;i++){const q=PZ_.give(),[a,b]=q.mark.map(z=>TEST.E[z-1]),s=q.steps[0],k=M(a)&&M(b)?3:!M(a)&&!M(b)?2:s.o.findIndex(o=>o.startsWith(M(a)?a.name.toLowerCase()+' gives':b.name.toLowerCase()+' gives'));
        if(s.a!==k||q.steps.some(x=>!x.o[x.a]))bad.push(q.text)}return bad}""")
    assert not bad
    page.click('#pzB')
    pick_kind(page, 'give')
    for _ in range(2):
        if page.locator('#pz [data-ch]').count():
            page.evaluate("()=>document.querySelectorAll('#pz [data-ch]')[0].click()")
    assert page.inner_text('#pzN') == 'Next puzzle'


def test_what_am_i_has_one_answer(open_page):
    page = open_page('')
    bad = page.evaluate("""()=>{const S=z=>{const s=[];let n=z;for(const c of[2,8,8,2]){if(n<=0)break;s.push(Math.min(n,c));n-=c}return s},bad=[];
      for(let i=0;i<400;i++){const q=PZ_.iam(),t=q.text,n=(t.match(/\\d+/g)||[]).map(Number);let z;
        if(t.includes('protons in'))z=n[0];else if(t.includes('whole atom'))z=n[0];else if(t.includes('particles'))z=n[0]-n[1];else if(t.includes('inside out'))z=n.reduce((a,b)=>a+b);
        else{const L=[];for(let k=3;k<=20;k++){const s=S(k);if(s.length===n[0]&&s[s.length-1]===n[1])L.push(k)}z=L.length===1?L[0]:-1}
        if(z!==q.z)bad.push([t,q.z])}return bad}""")
    assert not bad


def draws(page, name, n=60):
    return page.evaluate("([q,n])=>[...Array(n)].map(()=>{const p=PZ_[q]();return{text:p.text,mark:p.mark,steps:p.steps}})", [name, n])


def test_formula_puzzle_balances_the_charges(open_page):
    """Checked against valences written down here, not taken from the page."""
    import re
    page = open_page('')
    val = {**dict.fromkeys(['Li', 'Na', 'K', 'H', 'F', 'Cl', 'Br', 'I'], 1), **dict.fromkeys(['Mg', 'Ca', 'Ba', 'O', 'S'], 2), 'Al': 3, 'N': 3, 'P': 3, 'C': 4, 'Si': 4}
    ok = lambda f: (lambda a: len(a) == 2 and val[a[0][0]] * int(a[0][1] or 1) == val[a[1][0]] * int(a[1][1] or 1))(re.findall(r'([A-Z][a-z]?)(\d*)', re.sub('<[^>]+>', '', f)))
    for p in draws(page, 'form', 200):
        s = p['steps'][0]
        assert len(set(s['o'])) == 4
        assert [ok(x) for x in s['o']] == [i == s['a'] for i in range(4)], s


def test_bond_puzzle_follows_the_electronegativities(open_page):
    page = open_page('')
    e = page.evaluate("Object.fromEntries(TEST.E.map(e=>[e.z,[e.s,e.en,e.cat]]))")
    for p in draws(page, 'kind', 120):
        a = e[str(p['mark'][0])]
        b = e[str(p['mark'][-1])]
        d, k = abs(a[1] - b[1]), p['steps'][0]['a']
        metals = sum(x[2] in 'aetplc' for x in (a, b))
        assert k == (3 if metals == 2 else 0 if metals else 1 if d >= .45 else 2), (a, b)
        assert (len(p['steps']) == 2) == (k == 1)
        if k == 1:
            assert e[str(p['steps'][1]['z'])][1] == max(a[1], b[1])


def test_activity_puzzle_follows_the_series(open_page):
    page = open_page('')
    series = ['Mg', 'Zn', 'Fe', 'Ni', 'Sn', 'Pb', 'H', 'Cu', 'Ag', 'Au']
    sym = page.evaluate("Object.fromEntries(TEST.E.map(e=>[e.z,e.s]))")
    seen = set()
    for p in draws(page, 'push', 150):
        a, b = (sym[str(z)] for z in p['mark'])
        goes = 'Cl Br I'.split().index(a) < 'Cl Br I'.split().index(b) if a in ('Cl', 'Br', 'I') else series.index(a) < series.index(b)
        assert (p['steps'][0]['a'] == 0) == goes == (len(p['steps']) == 2), (a, b)
        if goes:
            assert sym[str(p['steps'][1]['z'])] == (b if a in ('Cl', 'Br', 'I') else a)
        seen.add((a in ('Cl', 'Br', 'I'), b == 'H', goes))
        # sodium, potassium and calcium react with the water, aluminium hides under its oxide, tin and lead are too close
        assert not {a, b} & {'Na', 'K', 'Ca', 'Al'} and {a, b} != {'Sn', 'Pb'}
    assert len(seen) == 6


def test_the_starter_level_has_the_activity_series_without_volts(open_page):
    page = open_page('#zinc&view=redox&level=starter')
    assert page.inner_text('#modes [data-m=redox]') == 'Activity series'
    panel = page.inner_text('#info .redox')
    assert ' V' not in panel and 'e⁻' not in panel and 'Zn' in panel and '(H)' in panel
    # only the metals of the school series and hydrogen carry a word and a colour
    words = page.evaluate("Object.fromEntries([...document.querySelectorAll('#pt .tile')].map(t=>[t.querySelector('.s').textContent,t.querySelector('.v').textContent]))")
    assert {s for s, w in words.items() if w != '—'} == set('K Ca Na Mg Al Zn Fe Ni Sn Pb H Cu Ag Au'.split())
    # each word says what the metal does, and the sample tile says with what
    assert (words['K'], words['Fe'], words['Au'], words['H']) == ('gives easily', 'gives', 'hardly gives', 'borderline')
    assert 'electrons?' in page.inner_text('#smp .lv')
    # the series itself stands under the table, in the colours of the tiles, and opens the elements
    assert page.locator('#trend svg').count() == 0 and page.locator('#trend [data-sz]').count() == 14
    assert page.evaluate("[...document.querySelectorAll('#trend [data-sz]')].every(b=>b.style.background===document.querySelector(`.tile[data-z=\"${b.dataset.sz}\"]`).style.background)")
    assert 'push those to its right' in page.inner_text('#trend')
    for width in (390, 900, 1300):  # right under the table, above the panel or beside it
        page.set_viewport_size({'width': width, 'height': 900})
        assert page.evaluate('''()=>{const r=id=>document.getElementById(id).getBoundingClientRect(),p=r('pt'),t=r('trend'),i=r('info');
          return t.top>=p.bottom-1&&t.top-p.bottom<60&&(!i.height||i.left>=t.left+300||i.top>=t.bottom-1)}''')
    page.set_viewport_size({'width': 1300, 'height': 900})
    page.click('#trend [data-sz="29"]')
    assert 'Copper' in page.inner_text('#info h2') and page.get_attribute('#trend [data-sz="29"]', 'aria-pressed') == 'true'
    page.click('.tile[data-z="9"]')
    assert 'not in the series' in page.inner_text('#info .redox')
    # in the other views the starter panel stays as short as it was
    page.evaluate("document.querySelector('#modes [data-m=cat]').click()")
    assert page.locator('#info .redox').count() == 0


def test_the_core_level_has_potentials_a_cell_and_the_series(open_page):
    page = open_page('#zinc&view=redox&level=core')
    assert page.inner_text('#modes [data-m=redox]') == 'Redox potential' and page.is_visible('#trend')
    panel = page.inner_text('#info .redox')
    assert '−0.76 V' in panel and 'Anode' in panel and 'Its place in the activity series' in panel and 'A plate of' not in panel
    assert 'A plate of' in open_page('#zinc&view=redox&level=higher').inner_text('#info .redox')

def test_the_kinds_stand_in_one_list_by_level(open_page):
    page = open_page('#view=cat&level=university', 'hu')
    page.click('#pzB')
    assert page.locator('#pzK optgroup').evaluate_all('g=>g.map(x=>x.label)') == ['Alap', 'Közép', 'Haladó', 'Profi']
    for kind in page.locator('#pzK option').evaluate_all('o=>o.map(x=>x.value)'):
        pick_kind(page, kind)
        assert page.input_value('#pzK') == kind
        card = page.locator('#pz').bounding_box()
        last = page.locator('#pzN').bounding_box()
        assert kind == 'mix' or last['y'] + last['height'] <= card['y'] + card['height'], kind


def test_phase_puzzle_agrees_with_the_melting_and_boiling_points(open_page):
    import re
    page = open_page('')
    e = page.evaluate("Object.fromEntries(TEST.E.map(e=>[e.z,[e.mp-273.15,e.bp-273.15]]))")
    seen = set()
    for p in draws(page, 'phase', 150):
        t = float(re.search(r'at (−?\d+) °C', p['text']).group(1).replace('−', '-'))
        mp, bp = e[str(p['mark'][0])]
        a = p['steps'][0]['a']
        assert a == (0 if t < mp else 1 if t < bp else 2) and t >= -260
        seen.add(a)
    assert seen == {0, 1, 2}


def test_spin_puzzle_counts_the_electrons(open_page):
    """Unpaired electrons worked out here by filling t2g and e_g."""
    import re
    page = open_page('#view=cat&level=university')
    group = {'V': 5, 'Cr': 6, 'Mn': 7, 'Fe': 8, 'Co': 9, 'Ni': 10}
    seen = set()
    for p in draws(page, 'hsls', 200):
        f = p['text'].split(': ')[1].split('. ')[0]
        metal = re.match(r'\[([A-Z][a-z]?)', f).group(1)
        ligand = -1 if 'CN' in f or 'F₆' in f else 0
        sup = f.split(']')[1]
        charge = int({'²': 2, '³': 3, '⁴': 4}[sup[0]]) * (-1 if sup[1] == '⁻' else 1)
        d = group[metal] - (charge - 6 * ligand)
        s1, s2, s3 = p['steps']
        assert int(s1['o'][s1['a']]) == d, f
        low = s2['a'] == 1
        t2g = min(d, 6) if low else min(d, 3) + max(0, min(d - 5, 3))
        eg = d - t2g
        free = lambda n, k: n if n <= k else 2 * k - n
        assert int(s3['o'][s3['a']]) == free(t2g, 3) + free(eg, 2), f
        assert (s2['a'] == 2) == (d <= 3 or d >= 8), f
        assert len(set(s3['o'])) == len(s3['o'])
        seen.add(f)
    assert len(seen) >= 12


def test_colour_and_boiling_puzzles(open_page):
    page = open_page('#view=cat&level=higher')
    for p in draws(page, 'hue', 200):
        a, b = p['steps']
        assert len(set(a['o'])) == 4 and not {'violet', 'purple'} <= set(a['o'])
        assert (a['o'][a['a']] == 'colourless') == (b['a'] >= 2), p['text']
    import re
    for p in draws(page, 'boil', 200):
        a, b = p['steps']
        t = [float(x.replace('−', '-')) for x in re.findall(r'(−?\d+) °C', a['w'])]
        first = re.sub('<[^>]+>', '', a['w']).split(':')[0].lower()
        assert t[0] > t[1] and re.sub('<[^>]+>', '', a['o'][a['a']]).lower() == first
        assert 0 <= b['a'] <= 2


def test_every_true_or_false_statement_is_reached_at_its_level(open_page):
    for level, least in (('starter', 18), ('core', 36), ('higher', 48), ('university', 53)):
        page = open_page(f'#view=cat&level={level}')
        n = page.evaluate("()=>{const s=new Set;for(let i=0;i<4000;i++)s.add(PZ_.tf().text);return s.size}")
        assert n >= least, (level, n)


def test_the_answers_give_the_reasoning(open_page):
    page = open_page('#view=cat&level=higher')
    for _ in range(30):
        w = page.evaluate("PZ_.who()")
        assert 'undefined' not in ' '.join(w['clues']) + w['why'] and 'group' in w['why']
    s = page.evaluate("PZ_.set()")
    assert s['why'].count('(') >= 4


def test_mystery_element_shows_every_clue_once_answered(open_page):
    """From the core level some elements have four clues; none may vanish with the answer."""
    page = open_page('#view=cat&level=core')
    page.click('#pzB')
    pick_kind(page, 'who')
    seen = set()
    for _ in range(12):
        while page.locator('#pzC').count():
            page.click('#pzC')
        before = page.locator('#pz .pzc li').all_inner_texts()
        page.click('#pzS')
        assert page.locator('#pz .pzc li').all_inner_texts() == before
        seen.add(len(before))
        page.click('#pzN')
    assert 4 in seen


def test_the_study_card_has_reactions_and_preparation(open_page):
    page = open_page('#zinc&level=core')
    page.evaluate('window.print=()=>{window.printed=document.querySelector("#prC").innerText}')
    page.click('#toolsB')
    page.click('#prB')
    page.check('input[value="card"]')
    page.click('#prGo')
    page.wait_for_function('window.printed')
    txt = page.evaluate('printed')
    assert '2Zn + O₂ → 2ZnO' in txt and 'Zn + 2H⁺ → Zn²⁺ + H₂' in txt and 'undefined' not in txt
    page.evaluate('window.printed=""')
    page.click('#toolsB')
    page.click('#prB')
    page.check('input[value="cardb"]')
    page.click('#prGo')
    page.wait_for_function('window.printed')
    assert '→' not in page.evaluate('printed')


def test_elements_without_a_flame_colour_are_faded(open_page):
    """At each level exactly the elements with a colour stay lit; the special tests light up more."""
    lit = []
    for lv in ('starter', 'core', 'higher'):
        page = open_page(f'#view=flame&level={lv}')
        assert page.locator('#pt .tile:not(.dim)').count() == page.locator('#key .chip,#key2 .chip').count()
        lit.append(page.locator('#pt .tile:not(.dim)').count())
    assert 0 < lit[0] < lit[1] <= lit[2]
    page.check('#flAll')
    assert page.locator('#pt .tile:not(.dim)').count() == page.locator('#key .chip,#key2 .chip').count() > lit[2]
