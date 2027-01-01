"""The address keeps the view, and a damaged address never breaks the page."""
import pytest

KEPT = [
    '#carbon&view=iso&level=advanced&isotope=14', '#zinc&view=redox&level=intermediate&pair=silver', '#iron&view=year&year=1869',
    '#sulfur&view=state&t=1500', '#mercury&view=haz&only=c', '#gold&view=blk&level=intermediate&orbital=6s',
    '#sodium&view=bond&level=intermediate&with=chlorine', '#carbon&view=scat&level=advanced&x=en&y=ie',
    '#fluorine&view=sim&level=intermediate&by=mat', '#gold&view=lat&level=intermediate', '#gold&view=story',
]
STATE = '''()=>[document.querySelector('#info h2').textContent,document.querySelector('#modes [data-m][aria-pressed=true]').dataset.m,
  document.querySelector('#level [aria-pressed=true]').dataset.lv,document.getElementById('key').innerText,document.querySelectorAll('.tile.dim').length,
  document.querySelector('.in')?.textContent,document.getElementById('pair')?.value,document.getElementById('ana')?.innerText]'''


@pytest.mark.parametrize('address', KEPT)
def test_link_survives_a_reload(open_page, address):
    first = open_page(address)
    name = address[1:].split('&')[0]
    assert first.inner_text('#info h2').lower() == name
    assert first.evaluate("document.querySelector('#modes [data-m][aria-pressed=true]').dataset.m") == address.split('view=')[1].split('&')[0]
    # the page writes the address itself only after a real touch or key press; visit another element and come back
    first.mouse.click(3, 3)
    first.evaluate("()=>{window.written=0;const r=history.replaceState.bind(history);history.replaceState=(...a)=>{window.written++;r(...a)}}")
    z = first.evaluate('n=>TEST.E.find(e=>e.name.toLowerCase()===n).z', name)
    for n in (z % 118 + 1, z):
        first.evaluate('n=>document.querySelector(`.tile[data-z="${n}"]`).click()', n)
    first.wait_for_function('window.written>0')
    written = first.evaluate('location.hash')
    assert written.startswith(f'#{name}')
    second = open_page(written)
    assert second.evaluate(STATE) == first.evaluate(STATE)


@pytest.mark.parametrize('address', [
    '#x&view=nope&t=abc&isotope=999', '#%E0%A4%A&view=en', '#zinc&view=hasownproperty&pair=zinc', '#iron&view=scat&x=constructor&y=z',
    '#iron&view=iso&isotope=0&level=9', '#&&&', '#iron&view=ox&only=99', '#gold&view=sim&with=gold&by=toString',
])
def test_damaged_link_is_harmless(open_page, address):
    page = open_page(address)
    assert page.locator('.tile').count() >= 118
    assert page.inner_text('#info h2')


HOME = """()=>document.querySelector('#modes [data-m][aria-pressed=true]').dataset.m==='cat'&&!document.querySelector('.tile.sel')&&!document.querySelector('.tile.dim')&&!location.hash"""


def test_a_fresh_page_starts_at_the_categories(open_page):
    assert open_page().evaluate(HOME)


def test_the_title_brings_back_the_start_and_a_reload_keeps_the_view(open_page):
    page = open_page('#sulfur&view=haz&only=c&level=advanced')
    assert not page.evaluate(HOME)
    page.mouse.click(3, 3)
    page.click('.tile[data-z="8"]')
    page.wait_for_timeout(400)
    page.reload()
    page.wait_for_function('window.TEST')
    assert page.evaluate("[document.querySelector('#modes [data-m][aria-pressed=true]').dataset.m,document.querySelector('.tile.sel').dataset.z,document.querySelector('#level [aria-pressed=true]').dataset.lv]") == ['haz', '8', '4']
    page.click('#home')
    page.wait_for_timeout(400)
    assert page.evaluate(HOME)
    assert page.evaluate("document.querySelector('#level [aria-pressed=true]').dataset.lv") == '1'


COPIED = """async b=>{let u;Object.defineProperty(navigator,'clipboard',{value:{writeText:async t=>{u=t}},configurable:true});document.querySelector(b).click();await new Promise(r=>setTimeout(r,50));return u}"""


def test_a_link_opens_a_tour_at_its_step(open_page):
    page = open_page('#tour=redox')
    assert page.inner_text('#tourH') == page.evaluate("TOURS.find(t=>t.id==='redox').en") and 'Step 1 of' in page.inner_text('#tour')
    page.click('#tourN')
    page.wait_for_function("location.hash.endsWith('&tour=redox&step=2')")
    link = page.evaluate(COPIED, '#tourC')
    assert link.endswith('&tour=redox&step=2')
    page.click('#tourN')
    page.wait_for_function("location.hash.endsWith('step=3')")
    shown = page.inner_text('#tour')
    page.reload()
    page.wait_for_function('window.TEST')
    assert page.inner_text('#tour') == shown
    page.go_back()
    page.wait_for_function("document.querySelector('#tour').innerText.includes('Step 2 of')")
    page.click('#tourX')
    page.wait_for_function("!location.hash.includes('tour=')")
    # the questions at the end, and ids that do not exist
    page = open_page('#tour=redox&step=99')
    assert page.locator('.tq li').count() and page.evaluate("localStorage.getItem('pt-tours')") is None
    assert not open_page('#tour=nope&step=x').is_visible('#tour')


def test_every_tour_opens_by_its_link(open_page):
    page = open_page()
    bad = page.evaluate("""async()=>{const no=[];for(const t of TOURS){location.hash='tour='+t.id;await new Promise(r=>setTimeout(r,60));if(document.getElementById('tourH').textContent!==t.en)no.push(t.id)}return no}""")
    assert not bad


def test_a_link_opens_a_kind_of_puzzle_and_the_score_stays(open_page):
    page = open_page('#puzzle=iej')
    assert page.input_value('#pzK') == 'iej' and page.get_attribute('#level [data-lv="3"]', 'aria-pressed') == 'true'
    assert page.evaluate(COPIED, '#pzL').endswith('&puzzle=iej')
    page.click('#pzS')
    page.click('#pzX')
    page.wait_for_function("!location.hash.includes('puzzle=')")
    page.click('#pzB')
    assert '0 of 1 right' in page.inner_text('#pz')
    page.wait_for_function("location.hash.includes('puzzle=mix')")
    page.reload()
    page.wait_for_function('window.TEST')
    assert '0 of 1 right' in page.inner_text('#pz')
    page.click('#pzZ')
    assert '0 of 0 right' in page.inner_text('#pz')
    assert not open_page('#puzzle=constructor').is_visible('#pz')


@pytest.mark.parametrize('lang', ['en', 'hu'])
def test_every_view_works_with_nothing_chosen(open_page, lang):
    page = open_page('#view=cat&level=advanced', lang)
    for m in page.evaluate("()=>[...document.querySelectorAll('#modes button[data-m]')].map(b=>b.dataset.m)"):
        page.evaluate("m=>{document.getElementById('home').click();document.querySelector(`#modes [data-m=${m}]`).click()}", m)
        assert page.evaluate("document.querySelector('#modes [data-m][aria-pressed=true]').dataset.m") == m
        assert page.inner_text('#info h2')
        page.evaluate("()=>{for(const b of document.querySelectorAll('#key button'))if(b.isConnected)b.click()}")


def test_hungarian_names_work_in_links(open_page):
    assert open_page('#kén', 'hu').inner_text('#info h2') == 'Kén'


def test_language_in_the_address(open_page):
    # the address wins over the browser's language, in both directions and with a view after it
    page = open_page('?lang=hu#iron&level=core', lang='en')
    assert page.get_attribute('html', 'lang') == 'hu'
    assert page.text_content('#level [data-lv="2"]') == 'Közép'
    assert open_page('?lang=en', lang='hu').get_attribute('html', 'lang') == 'en'
    assert open_page('?lang=de', lang='hu').get_attribute('html', 'lang') == 'hu'
    # it stays in the address while the view changes, and is not saved as the visitor's own choice
    page.click('#level [data-lv="3"]')
    page.wait_for_url('**/?lang=hu#**level=higher*')
    assert page.evaluate("localStorage.getItem('pt-lang')") is None


def test_flag_wins_over_the_language_in_the_address(open_page):
    page = open_page('?lang=hu#iron', lang='en')
    page.click('#lang [data-l="en"]')
    assert page.get_attribute('html', 'lang') == 'en'
    assert 'lang=' not in page.url and '#iron' in page.url
    page.reload()
    page.wait_for_function('window.TEST')
    assert page.get_attribute('html', 'lang') == 'en'


def test_copied_link_keeps_the_language_of_the_address(open_page):
    copied = """async () => { let u; Object.defineProperty(navigator, 'clipboard', {value: {writeText: async t => { u = t }}, configurable: true});
        document.querySelector('#share').click(); await new Promise(r => setTimeout(r, 50)); return u }"""
    assert '/?lang=hu#iron' in open_page('?lang=hu#iron').evaluate(copied)
    assert 'lang=' not in open_page('#iron').evaluate(copied)


@pytest.mark.parametrize('lang', ['en', 'hu'])
def test_every_element_links_to_its_film_and_articles(open_page, lang):
    page = open_page('#hydrogen&view=cat&level=beginner', lang)
    seen = page.evaluate('''()=>TEST.E.map(e=>{document.querySelector(`.tile[data-z="${e.z}"]`).click();
      return [e.z,e.nameEn,e.name,[...document.querySelectorAll('#info .out a')].map(a=>a.href)]})''')
    films = set()
    for z, en, name, (film, wiki, rsc) in seen:
        assert len(film.split('?v=')[1]) == 11
        films.add(film)
        assert wiki.startswith(f'https://{lang}.wikipedia.org/wiki/') and 'undefined' not in wiki
        assert rsc == f'https://periodic-table.rsc.org/element/{z}/{en.lower()}'
    assert len(seen) == len(films) == 118
