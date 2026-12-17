"""The address keeps the view, and a damaged address never breaks the page."""
import pytest

KEPT = [
    '#carbon&view=iso&level=advanced&isotope=14', '#zinc&view=redox&level=intermediate&pair=silver', '#iron&view=year&year=1869',
    '#sulfur&view=state&t=1500', '#mercury&view=haz&only=c', '#gold&view=blk&level=intermediate&orbital=6s',
    '#sodium&view=bond&level=intermediate&with=chlorine', '#carbon&view=scat&level=advanced&x=en&y=ie',
    '#fluorine&view=sim&level=intermediate&by=mat', '#gold&view=lat&level=intermediate', '#gold&view=story',
]
STATE = '''()=>[document.querySelector('#info h2').textContent,document.querySelector('#modes [aria-pressed=true]').dataset.m,
  document.querySelector('#level [aria-pressed=true]').dataset.lv,document.getElementById('key').innerText,document.querySelectorAll('.tile.dim').length,
  document.querySelector('.in')?.textContent,document.getElementById('pair')?.value,document.getElementById('ana')?.innerText]'''


@pytest.mark.parametrize('address', KEPT)
def test_link_survives_a_reload(open_page, address):
    first = open_page(address)
    name = address[1:].split('&')[0]
    assert first.inner_text('#info h2').lower() == name
    assert first.evaluate("document.querySelector('#modes [aria-pressed=true]').dataset.m") == address.split('view=')[1].split('&')[0]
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


def test_hungarian_names_work_in_links(open_page):
    assert open_page('#kén', 'hu').inner_text('#info h2') == 'Kén'
