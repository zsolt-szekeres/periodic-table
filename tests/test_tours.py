"""Every guided tour can be walked to the end, each step opens the view it names, and every question has an answer."""
import pytest


@pytest.mark.parametrize('lang', ['en', 'hu'])
def test_every_tour_walks_through(open_page, lang):
    page = open_page('', lang)
    tours = page.evaluate('window.TOURS')
    assert {t['lv'] for t in tours} == {1, 2, 3} and len(tours) >= 10
    for i, t in enumerate(tours):
        if not page.is_visible('#tour'):
            page.click('#tourB')
        while not page.query_selector('#tour [data-t]'):
            page.click('#tourP')
        page.evaluate("()=>document.querySelectorAll('#tour details').forEach(d=>d.open=true)")
        page.click(f'#tour [data-t="{i}"]')
        for step in t['steps']:
            page.wait_for_function("v=>document.querySelector('#modes [aria-pressed=true]').dataset.m===v", arg=step['h'].split('view=')[1].split('&')[0])
            assert page.inner_text('#tour p:not(.tn)') == step[lang]
            page.click('#tourN')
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
    assert page.evaluate('n=>window.TOURS[n].lv', first) == 3


def test_a_beginner_view_in_a_link_keeps_the_beginner_level(open_page):
    page = open_page('#view=bp')
    assert page.evaluate("document.querySelector('#level [aria-pressed=true]').dataset.lv") == '1'
