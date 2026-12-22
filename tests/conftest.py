"""Shared set-up: serves the folder, opens the page in Chromium and fails a test on any script error.

Run from the repository root:
    pip install -r tests/requirements.txt && playwright install chromium
    pytest tests
"""
import functools
import http.server
import pathlib
import threading

import pytest
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
LEVELS = ('beginner', 'intermediate', 'advanced')
LOCALE = {'en': 'en-GB', 'hu': 'hu-HU'}


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


class Server(http.server.ThreadingHTTPServer):
    def handle_error(self, request, address):
        """A page closed while its photos load is no news."""


@pytest.fixture(scope='session')
def site():
    handler = functools.partial(Quiet, directory=str(ROOT))
    server = Server(('127.0.0.1', 0), handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    yield f'http://127.0.0.1:{server.server_port}/'
    server.shutdown()


@pytest.fixture(scope='session')
def browser():
    with sync_playwright() as p:
        b = p.chromium.launch()
        yield b
        b.close()


def hook(route):
    """index.html with two windows for the tests: the element data, and untranslated Hungarian strings."""
    text = (ROOT / 'index.html').read_text(encoding='utf-8')
    for old, new in (
        ("const tr=(k,...a)=>{", "const tr=(k,...a)=>{if(lang==='hu'&&!Object.hasOwn(UI,k))(window.MISSING??=new Set()).add(k);"),
        ("fromHash();if(need(mode)>level)", "window.TEST={E,state,HZ,IONS,ies:e=>QU.ies(e)};fromHash();if(need(mode)>level)"),
    ):
        assert text.count(old) == 1, f'test hook not found in index.html: {old}'
        text = text.replace(old, new)
    route.fulfill(body=text, content_type='text/html; charset=utf-8')


@pytest.fixture
def open_page(browser, site):
    """open_page('#iron&view=mp', lang='hu', width=390) returns a ready page."""
    contexts, errors = [], []

    def go(address='', lang='en', width=1440, height=950, touch=False):
        context = browser.new_context(locale=LOCALE[lang], has_touch=touch, viewport={'width': width, 'height': height})
        contexts.append(context)
        page = context.new_page()
        page.on('pageerror', lambda e: errors.append(f'{address}: {e}'))
        page.route('https://fonts.g*/**', lambda r: r.abort())
        page.route(lambda url: url.split('#')[0].split('?')[0] == site, hook)
        page.goto(site + address)
        page.wait_for_function('window.TEST')
        return page

    yield go
    for context in contexts:
        context.close()
    assert not errors, errors


def pick_kind(page, kind):
    """Choose a kind of puzzle; asking for the kind already shown draws the next one."""
    if page.input_value('#pzK') == kind:
        page.click('#pzN')
    else:
        page.select_option('#pzK', kind)
