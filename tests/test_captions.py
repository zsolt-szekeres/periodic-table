"""The caption of every view at every level: it explains the view, and its tour exists, is not above the level and visits the view."""
from conftest import ROOT
import re

import pytest

LV = ['starter', 'core', 'higher', 'expert']
# the tour is the nearest one, though none of its steps opens this view
NEAR = {('state', 3), ('state', 4), ('mass', 3), ('ltype', 3), ('ltype', 4), ('flame', 4),}


@pytest.mark.parametrize('lang', ['en', 'hu'])
@pytest.mark.parametrize('level', [1, 2, 3, 4])
def test_every_view_explains_itself(open_page, lang, level):
    page = open_page(f'#iron&level={LV[level - 1]}', lang)
    modes = page.evaluate("[...document.querySelectorAll('#modes [data-m]')].filter(b=>!b.hidden&&getComputedStyle(b).display!=='none').map(b=>b.dataset.m)")
    tours = page.evaluate("Object.fromEntries(window.TOURS.map(t=>[t[document.documentElement.lang==='hu'?'hu':'en'],{lv:t.lv,v:t.steps.map(s=>(/view=(\\w+)/.exec(s.h)||[])[1])}]))")
    assert len(modes) > 15
    seen = {}
    for m in modes:
        page.evaluate("h=>{location.hash=h}", f'#iron&view={m}&level={LV[level - 1]}')
        page.wait_for_function("m=>document.querySelector(`#modes [data-m=\"${m}\"]`).getAttribute('aria-pressed')==='true'", arg=m)
        note = ' '.join(page.locator('#key .note:not(.srcl), #key2 .note:not(.srcl)').all_inner_texts())
        assert len(note) > 40, (m, note)
        button = page.locator('#keyT')
        seen[m] = button.count()
        if button.count():
            t = tours[re.sub(r'\s*→$', '', button.inner_text())]
            assert t['lv'] <= level and (m in t['v'] or (m, level) in NEAR), (m, button.inner_text())
    assert {m for m, n in seen.items() if not n} <= {'cp', 'price', 'sim', 'scat'}


def test_the_tour_of_a_view_opens_and_the_link_steps_aside(open_page):
    page = open_page('#view=ie&level=higher')
    page.click('#keyT')
    assert 'What do the ionisation jumps tell?' in page.inner_text('#tour')
    assert not page.is_visible('#keyT')


def test_what_a_value_belongs_to(open_page):
    for view, text in (('hl', 'atomic nucleus'), ('redox', 'reaction'), ('rad', 'single atom'), ('mp', 'substance')):
        assert text in open_page(f'#view={view}&level=higher').inner_text('.lens')
    assert open_page('#view=iso&level=higher').locator('.lens').count() == 0


def test_hafnium_is_no_larger_than_zirconium(open_page):
    r = open_page().evaluate('[TEST.E[39].rad,TEST.E[71].rad]')
    assert r[1] <= r[0]


def test_the_units_of_the_crust_view_are_the_ones_explained(open_page):
    for level, unit, other in (('starter', 'g/t', 'ppm'), ('core', 'ppm', 'g/t')):
        page = open_page(f'#view=crust&level={level}')
        note = ' '.join(page.locator('#key .note, #key2 .note').all_inner_texts())
        tiles = page.inner_text('#pt .tile[data-z="29"]')
        assert unit in note and unit in tiles and other not in note + tiles


def test_the_half_life_of_bismuth_has_a_raised_exponent(open_page):
    assert '10¹⁹' in open_page('#view=hl&level=core').text_content('#pt .tile[data-z="83"] .v')


def test_no_rare_word_for_striped_in_hungarian():
    assert not [f.name for f in [*ROOT.glob('*.js'), ROOT / 'index.html'] if 'sraffoz' in f.read_text(encoding='utf-8').lower()]


def test_the_mark_of_air_is_described_without_a_colour(open_page):
    for level in ('starter', 'core'):
        note = open_page(f'#view=dens&level={level}').locator('#key .note, #key2 .note').first.inner_text().lower()
        assert 'line across the scale marks' in note and 'black' not in note and 'white' not in note
    text = (ROOT / 'hu.js').read_text(encoding='utf-8')
    assert 'A fekete vonás' not in text and text.count('A skálát keresztező vonal a') == 2


def test_every_kind_of_magnetism_in_the_legend_is_explained(open_page):
    """Each type that a chip names is described in the caption (the ferrimagnet was missing)."""
    for level in ('core', 'higher', 'expert'):
        text = open_page(f'#view=mag&level={level}').inner_text('main').lower()
        note = text[text.index('a magnet strongly'):][:600]
        for kind in ('ferro-', 'para-', 'diamagnets', 'antiferromagnets', 'ferrimagnets'):
            assert kind in note, (level, kind)


def test_the_source_link_of_every_view_leads_to_its_own_paragraph(open_page):
    """Both languages have the same paragraphs in the same order, and each view finds the one named for it."""
    page = open_page('#level=expert')
    en, hu = (page.evaluate("l=>[...ABOUT[l].matchAll(/<dt>(.*?)<\\/dt>/g)].map(m=>m[1])", l) for l in ('en', 'hu'))
    assert len(en) == len(hu) and len(set(en)) == len(en)
    got = page.evaluate("""()=>{const o={};for(const b of document.querySelectorAll('.mg [data-m]')){b.click();const s=document.getElementById('srcb');if(!s)continue;s.click();o[b.dataset.m]=document.activeElement.textContent}return o}""")
    assert len(got) > 35 and set(got.values()) <= set(en)
    for view, title in (('rx', 'Typical reactions and preparation'), ('look', 'Appearance'), ('lat', 'Crystal structures'), ('tc', 'Thermal conductivity')):
        assert got[view] == title
