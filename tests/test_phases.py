"""The phase diagrams of the State view (Expert level): known points, boundaries, gaps that stay gaps, and the controls."""
import pytest

NAMES = {'H': 'hydrogen', 'He': 'helium', 'C': 'carbon', 'N': 'nitrogen', 'O': 'oxygen', 'F': 'fluorine', 'Ne': 'neon', 'Cl': 'chlorine',
         'Ar': 'argon', 'Kr': 'krypton', 'Xe': 'xenon', 'Hg': 'mercury', 'Fe': 'iron', 'Cs': 'caesium', 'W': 'tungsten', 'U': 'uranium', 'Pu': 'plutonium', 'Mg': 'magnesium'}
ATM = 101325
MAKE = 'const A=window.PHASES({tr:x=>x,esc:x=>x,dec:String,ln:e=>e.s,lang:()=>"en",T:()=>298,E:()=>window.TEST.E,est:e=>/^(Fr|At|Pa|Np|Bk|Cf)$/.test(e.s),again(){},sync(){},open(){}});'


def ask(page, body):
    return page.evaluate('()=>{' + MAKE + body + '}')


def test_known_states(open_page):
    page = open_page()
    for s, T, p, want in [
        ('N', 77, ATM, 'liquid'), ('N', 60, ATM, 'solid'), ('N', 90, ATM, 'gas'), ('N', 150, 1e7, 'fluid'), ('N', 50, 1, 'gas'),
        ('H', 20, ATM, 'liquid'), ('H', 10.5, ATM, 'solid'), ('H', 300, 1e10, 'solid'), ('H', 300, 1e9, 'fluid'),
        ('He', 3, ATM, 'liquid'), ('He', 1.8, ATM, 'super'), ('He', 1.3, 3e6, 'solid'), ('He', 1.3, 2e6, 'super'), ('He', 5, ATM, 'gas'),
        ('He', 1.3, 50, 'gas'), ('He', 300, 2e10, 'solid'),
        ('C', 1600, ATM, 'graphite'), ('C', 1600, 6e9, 'diamond'), ('Hg', 298.2, ATM, 'liquid'), ('Hg', 700, ATM, 'gas'), ('Hg', 230, ATM, 'solid'),
        ('Ar', 85, ATM, 'liquid'), ('Ar', 300, ATM, None), ('O', 90, ATM, 'liquid'), ('Cl', 298, ATM, 'gas'), ('Cl', 298, 9e5, 'liquid'),
        ('Fe', 298, ATM, 'alpha'), ('Fe', 1400, ATM, 'gamma'), ('Fe', 1700, ATM, 'delta'), ('Fe', 300, 5e9, 'alpha'), ('Fe', 300, 1e10, 'ae'), ('Fe', 300, 2e10, 'epsilon'),
        ('Fe', 1500, 1e10, 'gamma'), ('Fe', 5500, 3.3e11, 'epsilon'), ('Fe', 4500, 1.36e11, 'liquid'), ('Fe', 3000, 1.36e11, 'epsilon'), ('Fe', 2000, ATM, 'liquid'), ('Fe', 3200, ATM, 'gas'), ('Fe', 1500, 1e-4, 'gas'), ('Cs', 310, ATM, 'liquid'),
        ('Y', 3100, ATM, 'liquid'), ('Pu', 800, 1, 'solid'), ('Sm', 1500, 100, 'gas')]:
        got = ask(page, f"return A.at('{s}',{T},{p})")
        if (s, T) == ('Ar', 300):
            want = 'gas'
        assert got == want, (s, T, p, got)


def test_gaps_stay_gaps(open_page):
    page = open_page()
    for s, T, p in [('C', 1000, 2e9), ('C', 2100, ATM), ('Cl', 250, 1e8), ('O', 100, 1e8), ('Hg', 260, .01), ('Ne', 22, 1000), ('Xe', 300, 1e9),
                    ('U', 3000, 1000), ('Th', 3000, 5000), ('Fe', 3300, 5e5), ('Fe', 3300, 1e9), ('Fe', 3000, 4e11), ('Cs', 250, 1e-5)]:
        assert ask(page, f"return A.at('{s}',{T},{p})") is None, (s, T, p)


def test_boiling_and_melting_points_agree_with_the_panel(open_page):
    page = open_page()
    got = ask(page, f"return Object.keys(A.D).filter(s=>s!=='C'&&!A.D[s].m).map(s=>{{const e=window.TEST.E.find(e=>e.s===s),d=A.D[s];return[s,A.tAt(d.lv,{ATM}),e.bp,d.sl&&A.tAt(d.sl,{ATM}),e.mp]}})")
    assert len(got) == 11
    for s, b, bp, m, mp in got:
        assert abs(b - bp) < .35, (s, b, bp)
        if s != 'He' and m:
            assert abs(m - mp) < .35, (s, m, mp)
    assert abs(ask(page, f'return A.tAt(A.D.He.la,{ATM})') - 2.168) < .003


def test_the_curves_rise_and_meet(open_page):
    bad = ask(open_page(), """const no=[];for(const[s,d]of Object.entries(A.D)){for(const k of['lv','sl','sv','ss'])if(d[k])d[k].forEach((q,i)=>{if(i&&!(q[0]>d[k][i-1][0]&&q[1]>d[k][i-1][1]))no.push([s,k,i])});
      if(d.t&&d.lv&&s!=='Hg'&&!(d.lv[0][0]===d.t[0]))no.push([s,'triple']);if(d.sv&&d.sv[d.sv.length-1][0]!==d.t[0])no.push([s,'sv']);if(d.sl&&d.t&&d.sl[0][0]!==d.t[0])no.push([s,'sl'])}return no""")
    assert not bad


def test_the_vapour_pressure_of_metals(open_page):
    page = open_page()
    # temperatures of 1 Pa in the CRC Handbook: K 473, Zn 610, Ag 1283, Cu 1509, Fe 1728, Al 1482
    for s, want in {'K': 473, 'Zn': 610, 'Ag': 1283, 'Cu': 1509, 'Fe': 1728, 'Al': 1482}.items():
        got = ask(page, f"const d=A.D.{s};return A.tAt(d.sv,1)||A.tAt(d.lv,1)")
        assert abs(got / want - 1) < .005, (s, got)
    bad = ask(page, f"return Object.entries(A.D).filter(([s,d])=>d.m&&d.iv&&!(Math.abs(d.lv[d.lv.length-1][0]-d.bp)<.01&&Math.abs(d.lv[d.lv.length-1][1]/{ATM}-1)<1e-6)).map(x=>x[0])")
    assert not bad
    assert sorted(ask(page, "return Object.entries(A.D).filter(([s,d])=>d.m&&!d.iv).map(x=>x[0])")) == sorted('Th Pa U Np Pu Cm'.split())
    assert ask(page, 'return Object.keys(A.D).length') == 76


def test_iron_under_high_pressure(open_page):
    page = open_page()
    # melting: 1811 K at 1 atm, both branches of Anzellini 2013 meet, 4250 ± 250 K at 136 GPa (Morard 2018), 6230 ± 500 K at 330 GPa
    for p, want, tol in [(ATM, 1811.15, .1), (5.2e9, 1991, 1), (98.5e9, 3712, 12), (1.36e11, 4250, 250), (3.3e11, 6230, 50)]:
        assert abs(ask(page, f'return A.tAt(A.D.Fe.sl,{p})') - want) < tol, p
    for line, p, want in [('ag', ATM, 1185), ('gd', ATM, 1667), ('ag', 7.3e9, 820), ('ge', 7.31e9, 820), ('gd', 5.2e9, 1991), ('ge', 98.49e9, 3712)]:
        assert abs(ask(page, f'return A.tAt(A.D.Fe.{line},{p})') - want) < 3, (line, p)
    # no gap between the forms: from 300 K to the melting point every state has a name up to the edge of the figure
    assert ask(page, "for(let g=8;g<11.55;g+=.05)for(let T=300;T<3000;T+=50)if(!A.at('Fe',T,10**g))return[T,g];return 0") == 0
    page = opened(open_page, '#iron&view=state&level=expert')
    for i, name in enumerate(['α-iron (solid)', 'γ-iron (solid)', 'ε-iron (solid)']):
        page.click(f'[data-phw="{i}"]')
        assert page.inner_text('.phk') == name
    assert page.locator('.phhe .rf0 a').count() == 6 and 'boiling' not in page.inner_text('.phl')


def opened(open_page, address, lang='en', width=1440):
    page = open_page(address, lang, width=width)
    page.wait_for_selector('#phs')
    return page


@pytest.mark.parametrize('lang', ['en', 'hu'])
def test_every_diagram_opens(open_page, lang):
    page = open_page('#hydrogen&view=state&level=expert', lang)
    for s in NAMES:
        page.evaluate("s=>document.querySelector(`#pt .tile[data-z=\"${window.TEST.E.find(e=>e.s===s).z}\"]`).click()", s)
        for i in range(page.locator('[data-phw]').count() or 1):
            if page.locator('[data-phw]').count():
                page.click(f'[data-phw="{i}"]')
            assert page.locator('#phs .phn').count() >= 2, s
            text = page.inner_text('.phx')
            assert 'undefined' not in text and 'NaN' not in page.inner_html('.phx'), s


def test_the_controls(open_page):
    page = opened(open_page, '#nitrogen&view=state&level=expert')
    assert 'liquid' in page.inner_text('#pho') and 'boils at 77.4 K' in page.inner_text('#pho')
    page.click('.phb >> text=Critical point')
    page.wait_for_function("location.hash.includes('dot=126.19:')")
    page.evaluate("()=>{const t=document.getElementById('phT');t.value=50;t.dispatchEvent(new Event('input',{bubbles:true}))}")
    assert 'solid' in page.inner_text('.phk')
    page.click('.phb >> text=1 atm')
    assert '1 atm' in page.inner_text('.phv')
    page.locator('#phs').click(position={'x': 300, 'y': 240})
    assert 'gas' in page.inner_text('.phk')
    page.evaluate("()=>{const t=document.getElementById('t');t.value=70;t.dispatchEvent(new Event('input',{bubbles:true}))}")
    assert page.inner_text('.phv').startswith('70.0 K')


def test_a_link_opens_the_dot_and_the_level(open_page):
    page = opened(open_page, '#helium&view=state&dot=1.5:200000')
    assert page.inner_text('.phk') == 'superfluid (helium II)' and '1.50 K' in page.inner_text('.phv')
    page.click('.phhe [data-phd^="3:"]')
    assert page.inner_text('.phk') == 'liquid'


@pytest.mark.parametrize('lang', ['en', 'hu'])
def test_superfluid_helium_is_explained(open_page, lang):
    page = opened(open_page, '#helium&view=state&level=expert', lang)
    assert page.locator('.phhe').count() == 1 and page.locator('.phhe .rf0 a').count() >= 8
    assert page.evaluate("[...document.querySelectorAll('.phhe a')].every(a=>a.href.startsWith('https://'))")


def test_other_elements_and_levels(open_page):
    page = open_page('#bismuth&view=state&level=expert')
    assert 'no phase diagram' in page.inner_text('.phx')
    assert 'visible piece' in open_page('#oganesson&view=state&level=expert').inner_text('.phx')
    # from the Advanced level eleven elements have theirs; the melting and the boiling point lead to it
    assert open_page('#nitrogen&view=state&level=higher').locator('#phs').count() == 1
    assert open_page('#nitrogen&view=state&level=core').locator('.phx').count() == 0
    page = open_page('#iron&view=state&level=higher')
    assert page.locator('.phx').count() == 0 and 'Expert level' in page.inner_text('#info .phase')
    for view in ('mp', 'bp'):
        page = open_page(f'#carbon&view={view}&level=higher')
        page.click('[data-pho]')
        page.wait_for_selector('#phs')
    page = open_page('#nitrogen&view=cat&level=expert')
    page.click('[data-pho]')
    page.wait_for_selector('#phs')


def test_the_diagram_fits_a_phone(open_page):
    page = opened(open_page, '#helium&view=state&level=expert', 'hu', 390)
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')


def test_the_tour_quotes_the_diagrams(open_page):
    page = open_page()
    text = [s['en'] for s in page.evaluate("TOURS.find(t=>t.id==='phases').steps")]
    at = lambda s, k, p: ask(page, f"return A.tAt(A.D.{s}.{k},{p})")
    for step, s, k, p, want in [(0, 'N', 'sl', ATM, '63.2 K'), (0, 'N', 'lv', ATM, '77.4 K'), (3, 'Ar', 'sl', ATM, '83.8 K'), (7, 'He', 'la', ATM, '2.17 K')]:
        assert f"{at(s, k, p):.{1 if step < 7 else 2}f} K" == want and want in text[step], (s, k)
    assert round(at('Ar', 'sl', 1e8)) == 107 and '107 K' in text[3]
    assert abs(at('Cl', 'lv', .774e6) - 298.15) < .1 and '0.77 MPa' in text[2]
    assert abs(at('C', 'ss', 5.2535e9) - 1600) < 1 and '5.3 GPa' in text[6] and 51000 < 5.2535e9 / ATM < 52500
    assert abs(at('W', 'sv', 8.15e-6) - 2500) < 2 and '8 µPa' in text[8] and abs(at('Zn', 'sv', 10.6) - 673) < 1
    want = ['liquid', 'Triple point', 'liquid', 'solid', 'solid', 'Critical point', 'diamond', 'superfluid (helium II)', 'solid', 'ε-iron (solid)', 'α or ε, depending on its past']
    for k, phase in enumerate(want):
        page.evaluate(f"tourGo(TOURS.findIndex(t=>t.id==='phases'),{k})")
        page.wait_for_function("w=>document.querySelector('.phk')&&document.querySelector('.phk').textContent===w", arg=phase)


def test_on_a_phone_the_diagram_stands_above_the_card(open_page):
    page = open_page(width=390, height=800)
    page.evaluate("tourGo(TOURS.findIndex(t=>t.id==='phases'),5)")
    page.wait_for_selector('#phs')
    page.wait_for_timeout(1200)
    a, b = page.locator('#phs').bounding_box(), page.locator('#tour').bounding_box()
    assert a['y'] >= 0 and a['y'] + a['height'] <= b['y'] + 2
