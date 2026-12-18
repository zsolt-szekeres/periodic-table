"""Every guided tour can be walked to the end, and each step opens the view it names."""
import pytest


@pytest.mark.parametrize('lang', ['en', 'hu'])
def test_every_tour_walks_through(open_page, lang):
    page = open_page('', lang)
    tours = page.evaluate('window.TOURS')
    assert len(tours) >= 5
    for i, t in enumerate(tours):
        page.click('#tourB') if not page.is_visible('#tour') else None
        while not page.query_selector('#tour [data-t]'):
            page.click('#tourP')
        page.click(f'#tour [data-t="{i}"]')
        for step in t['steps']:
            page.wait_for_function("v=>document.querySelector('#modes [aria-pressed=true]').dataset.m===v", arg=step['h'].split('view=')[1].split('&')[0])
            assert page.inner_text('#tour p:not(.tn)') == step[lang]
            page.click('#tourN')
        page.click('#tourS')
        assert page.is_visible('#tourA')
        page.click('#tourN')
        assert not page.is_visible('#tour')
