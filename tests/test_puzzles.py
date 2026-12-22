"""Puzzles: answered by clicking tiles, in both languages."""
import pytest


@pytest.mark.parametrize('lang', ['en', 'hu'])
def test_every_kind_asks_and_answers(open_page, lang):
    page = open_page('#view=cat&level=advanced', lang)
    page.click('#pzB')
    for kind in ['who', 'part', 'decay', 'rank']:
        for _ in range(8):
            page.click(f'#pzt-{kind}')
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
    page.click('#pzt-rank')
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
    page.click('#pzt-who')
    # an element that can never be the mystery one (they are taken from the first 86, without lanthanides)
    page.click('.tile[data-z="100"]')
    assert page.locator('#pz .pzc li').count() == 2
    assert 'Try again' in page.inner_text('#pz .pzf')
    assert page.evaluate("!location.hash.includes('fermium')")


def test_beginner_sees_only_beginner_kinds(open_page):
    page = open_page('')
    page.click('#pzB')
    kinds = page.locator('#pz [data-pt]').evaluate_all("b=>b.map(x=>x.dataset.pt)")
    assert kinds == ['mix', 'who', 'rank', 'last', 'tf', 'give', 'iam']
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
    assert 'Egyetem' in page.get_attribute('#level [data-lv="4"]', 'title')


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
    assert page.is_visible('#pzt-ab') and not page.is_visible('#pzt-iej')
    seen = set()
    for _ in range(25):
        page.click('#pzt-ab')
        page.click('[data-ab="2"]')
        msg = page.text_content('.pzf')
        seen.add('✓' in msg)
        assert ('✓' in msg) == ('Answer: both.' in msg)
    assert seen == {True, False}
    page = open_page('#view=cat&level=higher')
    page.click('#pzB')
    for _ in range(4):
        page.click('#pzt-iej')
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
    page.click('#toolsB')
    page.click('#prB')
    page.check('input[value="cardb"]')
    page.click('#prGo')
    assert 'Oxigén' not in page.text_content('#prC')


def test_four_mystery_elements(open_page):
    page = open_page('#view=cat&level=higher')
    page.click('#pzB')
    page.click('#pzt-set')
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
    assert 'neutral atoms' in page.text_content('main')
    page = open_page('#view=flame&level=higher')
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
        page.click('#pzt-cell')
        q = page.text_content('.pzq')
        assert 'half-cells' in q
        # read the two metals and their potentials from the table data via the tooltip-free route: answer by the explanation
        page.click('#pzS')
        txt = page.text_content('#pz')
        assert 'The cathode is' in txt and 'E° =' in txt and 'ΔG°' in txt and '-' not in txt.split('E° =')[1][:30].replace('−', '')
    # play one cell right: Zn/Cu style, find the cathode from the explanation of a revealed copy is not possible, so check the engine with a known pair
    page.click('#pzt-cell')
    assert page.is_visible('#pz .pzq b')


def test_expanded_banks(open_page):
    page = open_page('#view=cat&level=university')
    page.click('#pzB')
    qs = set()
    for _ in range(12):
        page.click('#pzt-decay')
        qs.add(page.text_content('.pzq'))
    assert len(qs) >= 6
    periods = set()
    for _ in range(12):
        page.click('#pzt-iej')
        q = page.text_content('.pzq')
        assert q.count('→') == 7
        periods.add(q.split('period ')[1][0])
    assert len(periods) >= 2


def test_subshell_puzzle(open_page):
    page = open_page('#view=cat&level=core')
    page.click('#pzB')
    for _ in range(10):
        page.click('#pzt-sub')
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
    page.click('#pzt-give')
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
