"""Oxide character, the ion stepper, the hydride question and the newer puzzles."""
import re

import pytest

from conftest import pick_kind


def test_oxide_view_counts_and_splits(open_page):
    page = open_page('#chromium&view=oxa&level=intermediate')
    chips = page.locator('#key .chip').all_inner_texts()
    assert chips[:3] == ['Basic 41', 'Amphoteric 21', 'Acidic 19']
    info = page.locator('#info').inner_text()
    assert 'Oxide' in info and 'acidic' in info and 'amphoteric' in info


def test_ion_stepper_takes_4s_first_and_marks_partners(open_page):
    page = open_page('#iron&view=spin&level=intermediate&charge=2')
    page.wait_for_selector('#qim')
    assert 'Fe²⁺' in page.locator('.qi').inner_text()
    assert page.locator('.qb').first.get_attribute('aria-label').endswith('3d: 6, 4s: 0')
    assert page.locator('.tile.isoe').count() == 3  # Fe, Cr, Co³⁺
    page.click('#qim')
    page.wait_for_timeout(500)
    assert 'charge=3' in page.url
    assert page.locator('.qb').first.get_attribute('aria-label').endswith('3d: 5, 4s: 0')


def test_noble_gas_ions_show_their_outer_shell(open_page):
    page = open_page('#chlorine&view=spin&level=intermediate&charge=-1')
    page.wait_for_selector('#qim')
    assert page.locator('.qb').first.get_attribute('aria-label').endswith('3s: 2, 3p: 6')
    assert 'K⁺' in page.locator('#qbody').inner_text()


def test_hydride_question_joins_each_group(open_page):
    page = open_page('#view=scat&level=intermediate&question=14')
    assert 'water' in page.locator('#anq option:checked').inner_text()
    assert page.locator('#ana svg path.ln').count() == 4


def test_true_false_and_last_puzzles(open_page):
    page = open_page('#view=cat')
    page.click('#pzB')
    pick_kind(page, 'tf')
    page.click('#pzT')
    assert page.locator('#pz .pzf').inner_text().strip()
    assert page.locator('#pzT').count() == 0
    pick_kind(page, 'last')
    page.click('#pzS')
    assert page.locator('.tile.pzok').count() == 1


def test_plate_mass_change_in_the_cell_builder(open_page):
    page = open_page('#lead&view=redox&level=intermediate&pair=silver')
    assert '+8.5 g' in page.locator('#info').inner_text()
    page = open_page('#zinc&view=redox&level=intermediate&pair=copper')
    assert '−1.8 g' in page.locator('#info').inner_text()


def test_nucleus_puzzle_accepts_any_right_element(open_page):
    page = open_page('#view=cat&level=advanced')
    page.click('#pzB')
    pick_kind(page, 'nuc')
    for _ in range(30):
        if 'fewer neutrons' in page.locator('#pz .pzq').inner_text():
            break
        page.click('#pzN')
    page.click('.tile[data-z="2"]', force=True)
    assert 'He-3' in page.locator('#pz .pzf').inner_text()


def test_chart_of_nuclides(open_page):
    page = open_page('#lead&view=nuc&level=intermediate')
    svg = page.locator('#ana .nuc svg')
    assert page.locator('#ana .nuc rect[fill="var(--ink)"]').count() > 240  # the stable nuclei
    r = page.locator('#ana .nuc rect[fill="var(--ink)"]').last.bounding_box()
    page.mouse.move(r['x'] + r['width'] / 2, r['y'] + r['height'] / 2)
    assert 'doubly magic' in page.locator('#ana .ai').inner_text()
    page.click('[data-nb="hl"]')
    page.wait_for_timeout(500)
    assert 'colour=halflife' in page.url
    assert svg.count() == 1


def test_binding_energy_and_spin(open_page):
    card = lambda level: open_page(f'#carbon&view=iso&level={level}&isotope=13').locator('#iso .ic dl').inner_text()
    assert '7.47 MeV' in card('university') and '1/2' in card('university') and 'NMR' in card('university')
    assert '7.47 MeV' in card('higher') and 'NMR' not in card('higher') and 'MeV' not in card('core')
    page = open_page('#lead&view=iso&level=intermediate&isotope=208')
    assert 'doubly magic' in page.locator('#iso .ic dl').inner_text()
    page = open_page('#view=scat&level=intermediate&question=17')
    assert 'nuclear energy' in page.locator('#anq option:checked').inner_text()


def test_finished_tour_suggests_next_ones(open_page):
    page = open_page('#view=cat')
    i = page.evaluate("TOURS.findIndex(t=>t.en==='Chemical bonds')")
    n = page.evaluate(f"TOURS[{i}].steps.length")
    page.evaluate(f"tourGo({i},{n})")
    page.wait_for_timeout(300)
    nxt = page.locator('#tour .tl [data-t]')
    assert 1 <= nxt.count() <= 3
    name = nxt.first.text_content().split(' · ')[0]
    nxt.first.click()
    assert name in page.inner_text('#tourH')


def test_crystal_field_switch_and_carbonyl_count(open_page):
    page = open_page('#iron&view=spin&level=advanced&charge=2')
    page.click('[data-cf="strong"]')
    assert '0.00 BM' in page.locator('#qbody').inner_text()
    page.click('[data-cf="weak"]')
    assert '4.90 BM' in page.locator('#qbody').inner_text()
    page = open_page('#chromium&view=ox&level=intermediate')
    page.locator('#info [data-x="0"]').first.click()
    assert '6 + 6 × 2 = 18' in page.locator('#tip').inner_text()


def test_frost_diagram_at_advanced_level(open_page):
    page = open_page('#copper&view=ox&level=advanced')
    f = page.locator('#info .frost')
    assert f.count() == 1 and 'disproportionates' in f.inner_text()
    assert f.locator('path.fd').count() == 1  # Cu⁺ above the Cu–Cu²⁺ line
    assert 'The vertical axis is N·E°' in f.inner_text() and 'free energy' in f.locator('svg').text_content()
    page = open_page('#copper&view=ox&level=intermediate')
    assert page.locator('#info .frost').count() == 0


# Bratsch 1989, potentials at pH 0: state: volt-equivalent worked out from his couples; the state(s) above the line of their neighbours
FROST_NEW = {
    'oxygen': ({-2: -2 * 1.2291, -1: -0.695, 0: 0}, 1),
    'phosphorus': ({-3: 3 * 0.046, 0: 0, 1: -0.45, 3: 3 * -0.47, 5: 5 * -0.402}, 1),
    'sulfur': ({-2: -2 * 0.144, 0: 0, 4: 4 * 0.450, 6: 6 * 0.333}, 1),
    'chlorine': ({-1: -1.3604, 0: 0, 1: 1.630, 3: 1.630 + 2 * 1.674, 4: 1.630 + 2 * 1.674 + 1.184, 5: 5 * 1.458, 7: 7 * 1.392}, 1),
    'bromine': ({-1: -1.078, 0: 0, 1: 1.604, 5: 5 * 1.513, 7: 5 * 1.513 + 2 * 1.745}, 1),
    'iodine': ({-1: -0.535, 0: 0, 1: 1.430, 5: 5 * 1.200, 7: 5 * 1.200 + 2 * 1.567}, 1),
    'titanium': ({0: 0, 2: 2 * -1.60, 3: 3 * -1.37, 4: 4 * -1.00}, 0),
    'vanadium': ({0: 0, 2: 2 * -1.125, 3: 2 * -1.125 - 0.255, 4: 2 * -1.125 - 0.255 + 0.337, 5: 5 * -0.233}, 0),
    'cobalt': ({0: 0, 2: 2 * -0.282, 3: 2 * -0.282 + 1.92}, 0),
}


@pytest.mark.parametrize('el', FROST_NEW)
def test_frost_points_follow_bratsch(open_page, el):
    want, above = FROST_NEW[el]
    f = open_page(f'#{el}&view=ox&level=expert').locator('#info .frost')
    label = f.locator('svg').get_attribute('aria-label').split(':', 1)[1].replace('−', '-')
    got = {int(a): float(b) for a, b in re.findall(r'([+-]?\d+) (-?[\d.]+) V', label)}
    assert got.keys() == want.keys()
    assert all(abs(got[k] - want[k]) < .0101 for k in want), (got, want)
    assert f.locator('path.fd').count() == above


def test_redox_estimates_and_ferrate(open_page):
    page = open_page('#germanium&view=redox&level=advanced')
    assert 'estimate' in page.locator('#info .redox .ev').inner_text()
    page = open_page('#selenium&view=redox&level=advanced')
    assert page.locator('#info .redox .ev').inner_text().strip() == '−0.11 V'
    page = open_page('#iron&view=ox&level=expert')
    f = page.locator('#info .frost')
    assert f.locator('circle[style]').count() == 1 and 'estimate' in f.inner_text()  # ferrate: a hollow dot
    for el in ('iron', 'manganese', 'chromium', 'copper', 'nitrogen', *FROST_NEW):  # no label runs off the figure
        page = open_page(f'#{el}&view=ox&level=expert')
        assert page.evaluate("(()=>{const s=document.querySelector('#info .frost svg'),b=s.getBoundingClientRect();return [...s.querySelectorAll('.fs')].every(t=>{const r=t.getBoundingClientRect();return r.left>=b.left-.5&&r.right<=b.right+.5&&r.top>=b.top-.5})})()"), el
        # nor do two texts of the figure cover each other
        assert page.evaluate("(()=>{const r=[...document.querySelectorAll('#info .frost svg text:not([transform])')].map(t=>t.getBoundingClientRect());return r.every((a,i)=>r.every((b,j)=>j<=i||a.right<=b.left+1||b.right<=a.left+1||a.bottom<=b.top+4||b.bottom<=a.top+4))})()"), el


def test_review5_ion_fixes(open_page):
    page = open_page('#nickel&view=spin&level=intermediate&charge=1')
    page.wait_for_selector('#qim')
    assert page.locator('.qb').first.get_attribute('aria-label').endswith('3d: 9, 4s: 0')
    assert 'Term' not in page.locator('#qbody').inner_text()
    page = open_page('#hydrogen&view=spin&level=intermediate&charge=1')
    page.wait_for_selector('#qim')
    assert '0 electrons' in page.locator('.qi').inner_text()


def test_last_metal_of_period_two_is_beryllium(open_page):
    page = open_page('#view=cat')
    page.click('#pzB')
    pick_kind(page, 'last')
    for _ in range(60):
        if 'period 2' in page.locator('#pz .pzq').inner_text():
            break
        page.click('#pzN')
    page.click('.tile[data-z="4"]', force=True)
    assert 'Beryllium' in page.locator('#pz .pzf').inner_text()


def test_oxidation_states_table_matches_panel(open_page):
    # every element: the tile lists exactly the panel's common states, and has a star exactly when the panel shows rare ones
    page = open_page('#hydrogen&view=ox&level=core')
    bad = page.evaluate('''async()=>{
      const out=[],num=s=>+s.replace('−','-').replace('+','');
      for(let z=1;z<=118;z++){
        document.querySelector(`#pt .tile[data-z="${z}"]`).click();await new Promise(r=>setTimeout(r,0));
        const btn=[...document.querySelectorAll('#info .oxr button')],n0=btn.filter(b=>b.classList.contains('k')).length,com=btn.filter(b=>b.classList.contains('k')).map(b=>num(b.textContent)).filter(v=>v),
          rare=btn.filter(b=>!b.classList.contains('k')).map(b=>num(b.textContent)).filter(v=>v),
          v=document.querySelector(`#pt .tile[data-z="${z}"] .v`).textContent,star=v.endsWith('*'),
          shown=v.replace('*','').split(/[ …]/).filter(x=>x&&x!=='—'&&!x.startsWith('(')).map(num).filter(x=>x);
        if(com.length&&star!==(rare.length>0))out.push(z+' star '+v+' rare '+rare);
        if(com.length&&!shown.every(x=>com.includes(x)))out.push(z+' tile '+v+' panel '+com);
        if(com.length&&n0<4&&shown.length!==com.length)out.push(z+' missing '+v+' panel '+com)}
      return out}''')
    assert bad == []


def test_oxygen_peroxide_state_is_common(open_page):
    page = open_page('#view=ox')
    assert page.text_content('#pt .tile[data-z="8"] .v') == '−2 −1*'
    assert page.text_content('#pt .tile[data-z="47"] .v') == '+1*'


def test_isobars_and_isotones(open_page):
    page = open_page('#lead&view=nuc&level=university')
    page.click('[data-nm="bar"]')
    t = page.text_content('.nmk')
    page.wait_for_timeout(400)
    assert 'Isobars of' in t and 'same mass number' in t and 'mark=isobars' in page.url
    page.click('[data-nm="ton"]')
    assert 'same number of neutrons' in page.text_content('.nmk')


def test_mass_average_and_moment(open_page):
    page = open_page('#chlorine&view=iso&level=higher')
    assert '≈ 35.48' in page.text_content('#iso') and '35.452, the table value' in page.text_content('#iso')
    page = open_page('#chlorine&view=iso&level=core')
    assert '≈ 35.48' in page.text_content('#iso') and 'The table gives 35.45' in page.text_content('#iso')
    page = open_page('#sulfur&view=spin&level=university&charge=2')
    assert '2.83 BM' in page.text_content('#info')
    page = open_page('#sulfur&view=spin&level=higher&charge=2')
    assert 'BM' not in page.text_content('#info')


def test_atomic_mass_puzzle(open_page):
    page = open_page('#view=cat&level=core')
    page.click('#pzB')
    sym = {'6': 3, '10': 5, '35': 17, '63': 29, '69': 31, '79': 35, '85': 37, '107': 47, '121': 51, '151': 63, '185': 75, '191': 77, '203': 81}
    for _ in range(4):
        pick_kind(page, 'ar')
        a = page.text_content('.pzq').split('mass number ')[1].split(',')[0].split('.')[0].strip()
        page.click(f'#pt .tile[data-z="{sym[a]}"]')
        assert '✓' in page.text_content('.pzf')


def test_promotion_valences(open_page):
    page = open_page('#chlorine&view=spin&level=higher')
    s = [x.text_content() for x in page.query_selector_all('.qpr small')]
    assert [t.split(' · ')[1] for t in s] == ['1 unpaired', '3 unpaired', '5 unpaired', '7 unpaired']
    page = open_page('#chlorine&view=ion&level=core')
    assert not page.query_selector('.qpr')
    page = open_page('#nitrogen&view=spin&level=higher')
    assert not page.query_selector('.qpr')


def test_separation_energy_steps(open_page):
    page = open_page('#tin&view=nuc&level=university&colour=separation')
    assert page.is_visible('.sng') and 'colour=separation' in page.url
    assert 'magic number' in page.text_content('#ana')


def test_nuclide_chart_zoom_and_labels(open_page):
    page = open_page('#uranium&view=nuc&level=university')
    box = page.query_selector('.nuc svg').bounding_box()
    full = page.get_attribute('.nuc svg', 'viewBox')
    assert not page.query_selector('.nlab text')
    for _ in range(3):
        page.mouse.dblclick(box['x'] + box['width'] * .66, box['y'] + box['height'] * .33)
    assert page.get_attribute('.nuc svg', 'viewBox') != full
    labels = [t.text_content() for t in page.query_selector_all('.nlab text')]
    assert 'Pt' in labels and '195' in ''.join(labels)
    page.click('.nz0')
    assert page.get_attribute('.nuc svg', 'viewBox').replace('.00', '') == full.replace('.00', '')
    page.evaluate("(b=>document.querySelector('.nuc svg').dispatchEvent(new WheelEvent('wheel',{deltaY:-400,ctrlKey:true,clientX:b.x+300,clientY:b.y+300,bubbles:true,cancelable:true})))", box)
    assert page.get_attribute('.nuc svg', 'viewBox') != full


def test_zoomed_chart_keeps_axes(open_page):
    page = open_page('#uranium&view=nuc&level=university')
    assert not page.query_selector('.nzax')
    box = page.query_selector('.nuc svg').bounding_box()
    page.mouse.dblclick(box['x'] + box['width'] * .66, box['y'] + box['height'] * .33)
    ticks = [t.text_content() for t in page.query_selector_all('.nzax text')]
    assert 'N →' in ticks and any(t.isdigit() for t in ticks)


def test_puzzle_fixes_from_review(open_page):
    page = open_page('#view=cat&level=university')
    page.click('#pzB')
    seen, rel = [], 0
    for _ in range(20):
        pick_kind(page, 'set')
        q = page.text_content('.pzq')
        assert 'groups 1, 2 and 13–17' in q
        seen.append(q)
        rel += 'of the four' in q
    assert rel > 0
    for i in range(len(seen) - 11):  # the page rules out a repeat within the last 12 questions
        assert len(set(seen[i:i + 12])) == 12
    for _ in range(6):
        pick_kind(page, 'ar')
        q = page.text_content('.pzq')
        p = [float(x.split('%')[0].split()[-1]) for x in q.split('%')[:2]] if False else None
        nums = [float(w.rstrip('%')) for w in q.replace(',', '').split() if w.endswith('%')]
        assert abs(sum(nums) - 100) < 1e-9
    for _ in range(4):
        pick_kind(page, 'iej')
        assert page.text_content('.pzq').count('→') == 7
    pick_kind(page, 'nuc')
    assert 'tantalum' not in page.text_content('.pzq').lower()


def test_valley_of_stability_explained(open_page):
    page = open_page('#view=nuc&level=university', 'hu')
    assert 'Miért völgy?' in page.text_content('#ana')


def test_flerovium_and_moscovium_follow_spin_orbit_coupling(open_page):
    """7p1/2 fills first in the heaviest p elements: no lone electron in Fl, one in Mc."""
    page = open_page('#view=spin&level=university')
    tile = lambda z: page.text_content(f'#pt .tile[data-z="{z}"] .v').split()[0]
    assert [tile(z) for z in (82, 113, 114, 115, 116, 117, 118)] == ['2', '1', '0', '1', '2', '1', '0']
    page.click('.tile[data-z="114"]')
    assert 'pair up' in page.inner_text('#qbody') and '4.1 eV' in page.inner_text('#qbody')


def test_ionisation_energy_is_rounded_once(open_page):
    """The NIST values are kept with two decimals where one decimal would end in 5 and round the wrong way."""
    page = open_page('#view=ie')
    assert [page.text_content(f'#pt .tile[data-z="{z}"] .v') for z in (6, 26, 29, 33, 38, 99)] == ['1086', '762', '745', '944', '549', '614']


def test_superheavy_story_names_its_own_half_life(open_page):
    page = open_page('#flerovium&level=university&view=story')
    text = page.text_content('#info')
    assert 'about 4.8 s' in text and 'two months' not in text and '{0}' not in text


def test_low_spin_radius_is_shown(open_page):
    page = open_page('#cobalt&level=university')
    assert 'usual state: 54.5 pm' in page.text_content('#info .props')


def test_heaviest_7p_orbital_starts_as_a_sphere(open_page):
    """7p1/2 is filled first in Nh to Og: a sphere, 26% closer in flerovium; lead keeps the usual three pictures."""
    page = open_page('#flerovium&view=blk&orbital=7p&level=university')
    text = page.text_content('#qbody')
    assert '26% closer' in text and 'a sphere, not a dumbbell' in text and '0 through the nucleus' in text
    page.click('#qa1')
    assert '1 through the nucleus' in page.text_content('#qbody')
    assert open_page('#lead&view=blk&orbital=6p&level=university').locator('#qbody [data-qa]').count() == 3


def test_manganate_is_green_by_charge_transfer(open_page):
    page = open_page('#manganese&view=aq&level=university')
    text = page.text_content('#info .props')
    assert '3d¹, charge transfer' in text and '3d¹, d–d' not in text


def test_red_phosphorus_photo_has_its_own_temperature(open_page):
    assert 'white form below 317 K; this red form sublimes at 689 K' in open_page('#phosphorus&level=university').text_content('#info .phases')


def test_one_natural_isotope_is_not_an_average(open_page):
    assert 'its only natural isotope' in open_page('#phosphorus&level=beginner').text_content('#info')
    assert 'averaged over the natural isotopes' in open_page('#chlorine&level=beginner').text_content('#info')


def test_table_shape_label_is_translated(open_page):
    assert open_page('', lang='hu').text_content('#shapeL') == '18 oszlop'


def test_uncertain_and_corrected_values(open_page):
    """Oganesson-295 is not confirmed and says so; indium oxide counts as basic (OpenStax)."""
    page = open_page('?lang=en#oganesson&view=hl&level=core')
    assert page.evaluate("document.querySelectorAll('#pt .tile .v')[117].textContent").endswith('?')
    assert 'not confirmed' in page.evaluate("document.querySelectorAll('#pt .tile')[117].getAttribute('aria-label')")
    page = open_page('?lang=en#indium&view=oxa&level=core')
    assert 'basic' in page.evaluate("document.querySelectorAll('#pt .tile')[48].getAttribute('aria-label')").lower()


def test_cell_notes_say_what_the_potentials_leave_out(open_page):
    note = lambda a: ' '.join(open_page(a).locator('.celln').all_inner_texts())
    assert 'Potassium: it reacts with water' in (k := note('#potassium&view=redox&level=core&pair=fluorine')) and 'Fluorine: it reacts with water' in k
    assert 'Carbon: its couple' in note('#carbon&view=redox&level=core&pair=copper')
    al = note('#aluminium&view=redox&level=higher&pair=copper')
    assert 'thin layer of oxide' in al and 'table salt' in al
    assert note('#zinc&view=redox&level=higher&pair=copper') == ''


def test_carbon_zero_is_common_and_short_lived_examples_are_marked(open_page):
    page = open_page('#carbon&view=ox&level=core')
    assert page.locator('#ox0.k').count() == 1
    page = open_page('#iron&view=ox&level=core')
    assert page.locator('#ox0.k').count() == 0
    page.click('#ox7')
    assert 'not a stable substance' in page.inner_text('#tip')
    page.click('#ox6')
    assert 'not a stable substance' not in page.inner_text('#tip')


def test_oxide_and_hazard_notes(open_page):
    info = lambda a: open_page(a).inner_text('#info')
    assert 'fluorides of oxygen' in info('#fluorine&view=oxa&level=core')
    cr = info('#chromium&view=oxa&level=core')
    assert 'Cr(OH)₂, is basic' in cr
    assert 'white phosphorus' in info('#phosphorus&view=haz&level=core')
    assert 'solid silver too' in info('#silver&view=haz&level=core')
    assert 'toxic if swallowed (H301)' in info('#barium&view=haz&level=core')
    assert not open_page('#magnesium&view=spin&level=higher').query_selector('.qpr')


def test_ions_beyond_krypton(open_page):
    """Only the usual ions, in one step, so that no irregular configuration in between is shown."""
    page = open_page('#barium&view=spin&level=higher')
    assert page.inner_text('#qim') == '− 2 e⁻' and page.is_disabled('#qip')
    page.click('#qim')
    assert 'Ba²⁺' in page.inner_text('.qi') and '54 electrons' in page.inner_text('.qi') and page.is_disabled('#qim')
    assert 'I⁻' in page.inner_text('#info') and page.locator('.tile.isoe').count() >= 4
    page = open_page('#silver&view=spin&level=core&charge=1')
    label = page.locator('.qb').first.get_attribute('aria-label')
    assert '4d: 10' in label and '5s: 0' in label
    assert 'Ag²⁺' not in open_page('#silver&view=spin&level=higher&charge=2').inner_text('.qi')
    label = open_page('#iodine&view=spin&level=core&charge=-1').locator('.qb').first.get_attribute('aria-label')
    assert '5p: 6' in label
    assert 'up to krypton' in open_page('#gold&view=spin&level=higher').inner_text('#info')


def test_natural_radioactive_isotopes_are_named(open_page):
    """An element with stable isotopes is not simply "not radioactive" when nature mixes a radioactive one in."""
    row = lambda a, k: open_page(a).evaluate("k=>{const d=[...document.querySelectorAll('#info dt')].filter(d=>d.textContent===k).at(-1);return d?d.nextElementSibling.textContent:''}", k)
    assert row('#indium', 'Radioactive').startswith('mostly95.7%') and 'Indium-115' in row('#indium', 'Radioactive')
    assert row('#rubidium', 'Radioactive').startswith('partly27.8%')
    assert row('#potassium', 'Radioactive').startswith('only a trace of it0.0117%')
    assert row('#gold', 'Radioactive') == 'no' and row('#uranium', 'Radioactive').startswith('yes')
    assert 'Rhenium-187' in row('#rhenium&level=expert', 'Half-life')
    assert row('#carbon&level=core', 'Sublimation point').startswith('4098 K') and row('#carbon&level=core', 'Melting point') == ''
    assert row('#iron&level=core', 'Sublimation point') == ''
    assert 'ocean crust' in row('#plutonium&level=core', 'Made in') and 'uranium ores' in row('#neptunium', 'Made in')


def test_heavy_actinides_have_estimated_potentials(open_page):
    page = open_page('#californium&view=redox&level=expert')
    assert '−1.94 V' in page.inner_text('.redox') and 'estimate' in page.inner_text('.redox')
    assert 'too few atoms' in open_page('#dubnium&view=redox&level=expert').inner_text('#info')
    assert '√eV' not in open_page('#oxygen&view=en&level=expert').inner_text('body')
