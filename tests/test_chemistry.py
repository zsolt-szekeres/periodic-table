"""Oxide character, the ion stepper, the hydride question and the newer puzzles."""


def test_oxide_view_counts_and_splits(open_page):
    page = open_page('#chromium&view=oxa&level=intermediate')
    chips = page.locator('#key .chip').all_inner_texts()
    assert chips[:3] == ['Basic 41', 'Amphoteric 22', 'Acidic 17']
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
    page.click('#pzt-tf')
    page.click('#pzT')
    assert page.locator('#pz .pzf').inner_text().strip()
    assert page.locator('#pzT').count() == 0
    page.click('#pzt-last')
    page.click('#pzS')
    assert page.locator('.tile.pzok').count() == 1


def test_plate_mass_change_in_the_cell_builder(open_page):
    page = open_page('#lead&view=redox&level=intermediate&pair=silver')
    assert '+8.5 g' in page.locator('#info').inner_text()
    page = open_page('#zinc&view=redox&level=intermediate&pair=copper')
    assert '−1.8 g' in page.locator('#info').inner_text()


def test_nucleus_puzzle_accepts_any_right_element(open_page):
    page = open_page('#view=cat&level=intermediate')
    page.click('#pzB')
    page.click('#pzt-nuc')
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
    page = open_page('#carbon&view=iso&level=intermediate&isotope=13')
    card = page.locator('#iso .ic dl').inner_text()
    assert '7.47 MeV' in card and '1/2' in card and 'NMR' in card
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
    nxt.first.click()
    assert 'octet' in page.locator('#tour .tn').first.inner_text()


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
    page = open_page('#copper&view=ox&level=intermediate')
    assert page.locator('#info .frost').count() == 0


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
    page.click('#pzt-last')
    for _ in range(60):
        if 'period 2' in page.locator('#pz .pzq').inner_text():
            break
        page.click('#pzN')
    page.click('.tile[data-z="4"]', force=True)
    assert 'Beryllium' in page.locator('#pz .pzf').inner_text()
