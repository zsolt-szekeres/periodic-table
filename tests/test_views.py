"""Every view, element, level and language draws without errors or leftovers such as NaN."""
import pytest

from conftest import LEVELS

# NaN₃ is a compound, a bare NaN is a mistake
LEFTOVER = r'/\bNaN\b(?![₀-₉])|undefined|Infinity|\[object/'


@pytest.mark.parametrize('lang', ['en', 'hu'])
@pytest.mark.parametrize('level', LEVELS)
def test_every_view(open_page, level, lang):
    page = open_page(f'#copper&view=cat&level={level}', lang)
    seen, bad = page.evaluate('''()=>{const bad=[],m=[...document.querySelectorAll('#modes button')].filter(b=>!b.hidden);
      for(const b of m){b.click();for(const id of['pt','key','trend','ana']){const n=document.getElementById(id);if(n&&%s.test(n.textContent))bad.push([b.dataset.m,id])}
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
    page = open_page('#hydrogen&view=story', lang)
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
    missing = page.evaluate('''()=>[...document.querySelectorAll('#modes button')].filter(b=>{b.click();return!document.getElementById('srcb')}).map(b=>b.dataset.m)''')
    assert set(missing) <= {'cat', 'state', 'scat'}


@pytest.mark.parametrize('lang', ['en', 'hu'])
@pytest.mark.parametrize('width', [390, 744, 820, 1080, 1440])
def test_nothing_sticks_out_sideways(open_page, width, lang):
    page = open_page('#copper&view=mp&level=advanced', lang, width, 900, touch=width < 1100)
    wide = page.evaluate('''()=>[...document.querySelectorAll('#modes button')].filter(b=>{b.click();return document.documentElement.scrollWidth>innerWidth}).map(b=>b.dataset.m)''')
    assert not wide
