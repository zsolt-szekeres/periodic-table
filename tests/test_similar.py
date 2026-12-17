"""The search for similar elements gives answers a chemist would accept."""
import pytest

FIRST = "[...document.querySelectorAll('#ana .siy')].map(x=>x.textContent)"


@pytest.mark.parametrize('element, partner', [
    ('fluorine', 'Cl'), ('chlorine', 'Br'), ('bromine', 'Cl'), ('oxygen', 'S'), ('nitrogen', 'P'), ('potassium', 'Rb'), ('zirconium', 'Hf'),
    ('niobium', 'Ta'), ('krypton', 'Xe'), ('copper', 'Ag'), ('barium', 'Sr'), ('arsenic', 'P'),
])
def test_chemistry(open_page, element, partner):
    assert open_page(f'#{element}&view=sim&level=intermediate').evaluate(FIRST)[0] == partner


@pytest.mark.parametrize('element, partner', [('chlorine', 'F'), ('xenon', 'Kr'), ('gold', 'Cu'), ('sodium', 'K'), ('indium', 'Sn')])
def test_material(open_page, element, partner):
    assert open_page(f'#{element}&view=sim&level=intermediate&by=mat').evaluate(FIRST)[0] == partner


def test_fluorine_is_nothing_like_a_noble_gas(open_page):
    found = open_page('#fluorine&view=sim&level=intermediate').evaluate(FIRST)
    assert not set(found) & {'He', 'Ne', 'Ar', 'Kr', 'Xe', 'Rn'}
