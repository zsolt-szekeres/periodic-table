"""The scatter plot draws exactly the elements it counts."""
import pytest

DRAWN = '''()=>{const n=document.querySelectorAll('#ana svg g[data-z]').length,t=[...document.querySelectorAll('#ana .note')].map(x=>x.textContent).join(' '),m=t.match(/(\\d+) elements\\)/);
  return[n,m&&+m[1],/NaN|undefined|Infinity/.test(document.querySelector('#ana svg').outerHTML)]}'''
SET = '''([id,v])=>{const s=document.getElementById(id);s.value=v;s.onchange({target:s})}'''
OPTIONS = 'id=>[...document.getElementById(id).options].map(o=>o.value)'


def start(open_page):
    return open_page('#iron&view=scat&x=z&y=ie&level=advanced')


def test_every_pair_of_axes(open_page):
    page = start(open_page)
    keys, bad = page.evaluate(OPTIONS, 'anx'), []
    for i, x in enumerate(keys):
        for y in keys[i + 1:]:
            page.evaluate("()=>{location.hash='#iron&view=cat'}")
            page.evaluate("([x,y])=>{location.hash=`#iron&view=scat&x=${x}&y=${y}&level=advanced`}", [x, y])
            page.wait_for_function("([x,y])=>document.getElementById('anx')?.value===x&&document.getElementById('any').value===y", arg=[x, y])
            drawn, counted, broken = page.evaluate(DRAWN)
            if broken or (counted is not None and drawn != counted) or drawn == 0:
                bad.append((x, y, drawn, counted))
    assert not bad


@pytest.mark.parametrize('axes', [('crust', 'price'), ('z', 'ea'), ('rad', 'ie')])
def test_no_size_choice_hides_an_element(open_page, axes):
    page = open_page(f'#iron&view=scat&x={axes[0]}&y={axes[1]}&level=advanced')
    bad = []
    for size in page.evaluate(OPTIONS, 'ans'):
        page.evaluate(SET, ['ans', size])
        drawn, counted, broken = page.evaluate(DRAWN)
        if broken or drawn != counted:
            bad.append((size, drawn, counted))
    assert not bad


def test_a_property_is_never_compared_with_itself(open_page):
    page = start(open_page)
    assert page.evaluate("document.querySelector('#any option[value=z]').disabled && document.querySelector('#anx option[value=ie]').disabled")
    page = open_page('#iron&view=scat&x=z&y=z&level=advanced')
    assert page.evaluate("document.getElementById('anx').value !== document.getElementById('any').value")


def test_weak_correlation_is_not_called_no_link(open_page):
    text = open_page('#iron&view=scat&x=z&y=ea&level=advanced').inner_text('#ana')
    assert 'no steady trend' in text and 'repeating pattern' in text
