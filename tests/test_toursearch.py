"""The search among the guided tours, above their map."""
import json
import pathlib

QUERIES = json.loads((pathlib.Path(__file__).parent / 'toursearch.json').read_text(encoding='utf-8'))


def test_every_tour_has_search_phrases(open_page):
    page = open_page('')
    ids = page.evaluate('TOURS.map(t=>t.id)')
    kw = page.evaluate('TOURKW')
    assert set(kw) == set(ids)
    for k, v in kw.items():
        for lang in ('en', 'hu'):
            assert len([x for x in v[lang].split(',') if x.strip()]) >= 5, (k, lang)


def test_the_search_finds_what_a_student_types(open_page):
    """toursearch.json: what is typed, and the tours of which one has to come first."""
    page = open_page('')
    for lang, rows in QUERIES.items():
        got = page.evaluate('([l,Q])=>{const f=TOURFIND(TOURS,l);return Q.map(q=>f(q,1).map(r=>r.id))}', [lang, [q for q, _ in rows]])
        bad = [(q, want, ids[:3]) for (q, want), ids in zip(rows, got) if not ids or ids[0] not in want.split()]
        assert not bad
    for q in ('', ' ', 'a', 'asdfgh', '<b>', '((', '…'):
        assert page.evaluate("q=>TOURFIND(TOURS,'hu')(q,1).length", q) == 0, q


def test_the_search_field_of_the_map(open_page):
    page = open_page('', 'hu', width=1300, height=800)
    page.click('#tourB')
    page.click('#tourMap')
    page.fill('.tks input', 'félvezető')
    assert 'Vezetők és félvezetők' in page.inner_text('.tks li >> nth=0')
    page.keyboard.press('ArrowDown')
    assert page.evaluate("document.activeElement.dataset.h") == 'conductors'
    page.keyboard.press('Enter')
    assert page.get_attribute('.tkn[data-n=conductors]', 'aria-pressed') == 'true' and not page.is_visible('.tks ul')
    assert page.input_value('.tks input') == 'félvezető'
    # Escape empties the field first, and closes the map only then
    page.click('.tks input')
    page.keyboard.press('Escape')
    assert page.input_value('.tks input') == '' and page.is_visible('#tmap')
    page.fill('.tks input', 'xyzxyz')
    assert page.is_visible('.tks [role=status]') and 'Nincs találat' in page.inner_text('.tks [role=status]')
    page.click('.tks .cl')
    assert page.input_value('.tks input') == ''
    page.keyboard.press('Escape')
    page.wait_for_selector('#tmap', state='detached')


def test_a_hit_opens_the_tour_at_its_step(open_page):
    page = open_page('', 'hu', width=390, height=800)
    page.click('#tourB')
    page.click('#tourMap')
    page.fill('.tks input', 'miért arany színű az arany')
    assert page.evaluate("document.getElementById('tmap').scrollWidth<=innerWidth")
    b = page.locator('.tks li [data-s]').first
    label = b.inner_text()
    b.click()
    page.wait_for_selector('#tmap', state='detached')
    assert label in page.inner_text('#tour')


def test_a_tapped_hit_is_chosen_where_buttons_take_no_focus(open_page):
    """Safari on the iPad gives a tapped button no focus: it goes to the dialog, and the list must not close before the tap counts."""
    for width, height in ((1024, 768), (820, 1180), (390, 800)):
        page = open_page('', 'hu', width=width, height=height)
        page.click('#tourB')
        page.click('#tourMap')
        page.evaluate("""()=>{const d=document.getElementById('tmap');d.tabIndex=-1;d.addEventListener('mousedown',e=>{if(e.target.closest('button')){e.preventDefault();d.focus()}},true)}""")
        page.fill('.tks input', 'félvezető')
        page.click('.tks li button >> nth=0')
        assert page.get_attribute('.tkn[data-n=conductors]', 'aria-pressed') == 'true', width
        assert page.is_visible('#tmG') and not page.is_visible('.tks ul')
        r = page.evaluate("(()=>{const a=document.querySelector('.tkn[data-n=conductors]').getBoundingClientRect(),v=document.querySelector('.tkv').getBoundingClientRect();return a.top>=v.top-1&&a.bottom<=v.bottom+1&&a.left>=v.left-1&&a.right<=v.right+1})()")
        assert r, width
        assert page.evaluate("document.activeElement.tagName") != 'INPUT'
        page.click('#tmG')
        page.wait_for_selector('#tmap', state='detached')
        assert 'Vezetők és félvezetők' in page.inner_text('#tour')


def test_the_tab_key_closes_the_list_of_hits(open_page):
    page = open_page('', 'hu', width=1300, height=800)
    page.click('#tourB')
    page.click('#tourMap')
    page.fill('.tks input', 'félvezető')
    n = page.locator('.tks ul button').count()
    for _ in range(n + 1):
        page.keyboard.press('Tab')
        assert page.is_visible('.tks ul')
    page.keyboard.press('Tab')
    assert not page.is_visible('.tks ul')
