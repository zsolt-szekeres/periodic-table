"""Puzzles: answered by clicking tiles, in both languages."""
import pytest


@pytest.mark.parametrize('lang', ['en', 'hu'])
def test_every_kind_asks_and_answers(open_page, lang):
    page = open_page('', lang)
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
