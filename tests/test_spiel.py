"""Browserprüfungen für die statisch ausgelieferte Geschichte."""

import os
import re
import unittest
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread

from playwright.sync_api import sync_playwright


class StaticFiles(SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass


class GameTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        root = Path(__file__).resolve().parents[1]
        cls.server = ThreadingHTTPServer(('127.0.0.1', 0), partial(StaticFiles, directory=str(root)))
        Thread(target=cls.server.serve_forever, daemon=True).start()
        cls.addClassCleanup(cls.server.server_close)
        cls.addClassCleanup(cls.server.shutdown)
        playwright = sync_playwright().start()
        cls.addClassCleanup(playwright.stop)
        cls.browser = playwright.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'))
        cls.addClassCleanup(cls.browser.close)

    def start_game(self, mode, width):
        self.mode = mode
        self.context = self.browser.new_context(viewport={'width': width, 'height': 850},
                                                has_touch=mode == 'touch', is_mobile=mode == 'touch',
                                                reduced_motion='no-preference', locale='de-DE')
        self.addCleanup(self.context.close)
        self.page = self.context.new_page()
        self.errors = []
        self.page.on('pageerror', lambda error: self.errors.append(str(error)))
        self.page.set_default_timeout(5000)
        self.page.goto(f'http://127.0.0.1:{self.server.server_port}/')

    def reach(self, control):
        for _ in range(110):
            if control.evaluate('el => document.activeElement === el'):
                return
            self.page.keyboard.press('Tab')
        self.fail(f'Per Tab nicht erreichbar: {control}')

    def activate(self, control):
        self.assertEqual(control.count(), 1)
        if self.mode == 'touch':
            control.tap()
        elif self.mode == 'keyboard':
            self.reach(control)
            self.page.keyboard.press('Space' if control.evaluate('el => el.matches("input")') else 'Enter')
        else:
            control.click()

    def choose(self, label):
        self.activate(self.page.get_by_role('button', name=re.compile(label, re.I)))
        self.assertTrue(self.page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1'))

    def enter(self, selector, value):
        control = self.page.locator(selector)
        if self.mode == 'keyboard':
            self.reach(control)
            self.page.keyboard.press('ControlOrMeta+a')
            self.page.keyboard.type(value)
        else:
            control.fill(value)

    def test_loose_sheets(self):
        cases = [
            ('touch', 390, 'street', 'ZEIT', ['voice', 'ledger'], 'word', 'diktieren lassen', 'Die Berichtigung'),
            ('keyboard', 1280, 'petition', 'BELEG', ['ledger', 'margin'], 'power', 'Stundenblatt zu überlassen', 'Das Stundenbuch'),
            ('mouse', 320, 'street', 'MORGEN', ['voice', 'margin'], 'power', 'ins Rechteblatt', 'Der aufgehobene Brief'),
        ]
        for mode, width, route, title, evidence, reading, choice, ending in cases:
            with self.subTest(mode=mode, route=route, ending=ending):
                self.start_game(mode, width)
                self.play(route, title, evidence, reading, choice, ending)
                self.assertEqual(self.errors, [])

    def play(self, route, title, evidence, reading, choice, ending):
        p = self.page
        self.assertEqual(p.locator('#name').input_value(), 'Lucile')
        self.enter('#name', 'Marie')
        self.choose('gegenlesen')
        self.assertIn('Marie', p.locator('main').inner_text())
        self.choose('neu setzen')
        self.assertTrue(p.locator('#pull-print').is_disabled())
        if self.mode == 'touch':
            for char in title:
                self.choose(f'^Letter {char} setzen$')
        else:
            self.enter('#headline', title)
        for bit in evidence:
            self.activate(p.locator(f'input[value={bit}]'))
        extra = next(bit for bit in ('voice', 'ledger', 'margin') if bit not in evidence)
        self.activate(p.locator(f'input[value={extra}]'))
        self.assertFalse(p.locator(f'input[value={extra}]').is_checked())
        if route == 'street':
            self.activate(p.locator('#signed'))
        p.reload()
        self.assertEqual(p.locator('#headline').input_value(), title)
        self.activate(p.locator('#pull-print'))
        if self.mode == 'touch':
            self.choose('überspringen')
        first = p.locator('.sheet-first').inner_text()
        self.assertIn(title, first)
        self.assertEqual('Gesetzt von Marie' in first, route == 'street')
        for bit, phrase in [('voice', 'Geh schon'), ('ledger', 'Im Lohnbuch fehlt'), ('margin', 'Die Näherin Elise bestätigt')]:
            self.assertEqual(phrase in first, bit in evidence)
        if route == 'street':
            self.choose('Mit Ninon')
            self.choose('auf die Kiste')
            self.choose('Die Bäckerin fragen')
            self.assertIn('Liebe Marie', p.locator('main').inner_text())
            self.choose('nebeneinanderlegen')
        else:
            self.choose('Mit Adèle in')
            self.choose('samt Kreuz')
            self.choose('Erklärungen für Adèles')
        for year in ['1789', '1791']:
            card = p.locator(f'.source-card[data-document="{year}"]')
            self.activate(card.get_by_role('button', name='Ausgabe und Fundstelle'))
            self.assertTrue(p.locator('dialog[open] [lang=fr]').is_visible())
            self.assertIn('übersetzung', p.locator('dialog').inner_text().lower())
            self.activate(p.locator('#close'))
            self.activate(card.locator(f'[data-mode={reading}]'))
            p.reload()
            self.assertTrue(card.locator('mark').is_visible())
        radio = p.locator(f'input[name=reading][value={reading}]')
        if self.mode == 'keyboard' and reading == 'power':
            self.reach(p.locator('input[name=reading]').first)
            p.keyboard.press('ArrowDown')
        else:
            self.activate(radio)
        self.assertTrue(radio.is_checked())
        self.activate(p.locator('#pull-print'))
        second = p.locator('.sheet-second').inner_text()
        self.assertIn('Wer steht im Satz?' if reading == 'word' else 'Wer macht das Gesetz?', second)
        self.choose('Rechnung bitten')
        self.choose('unter das gefaltete Blatt' if route == 'street' else 'jeden Freitag')
        self.assertEqual(first, p.locator('.sheet-first').inner_text())
        consequences = {'voice': 'zwei Spalten gemacht', 'margin': 'wem soll ich glauben?', 'ledger': 'mussten sie selbst aushandeln'}
        self.assertIn(consequences[extra], p.locator('.paragraphs').inner_text())
        self.choose('gutschreiben')
        self.choose(choice)
        self.assertIn(ending.lower(), p.locator('main').inner_text().lower())
        kept = p.locator('main .preserved').inner_text()
        p.reload()
        self.choose('Die Druckmappe aufschlagen')
        self.assertEqual(p.locator('dialog .preserved').inner_text(), kept)
        self.assertEqual(p.locator('dialog details').count(), 3)

    def test_bookmark(self):
        self.start_game('keyboard', 390)
        p = self.page
        self.choose('versprechen')
        self.choose('neu setzen')
        self.enter('#headline', 'ZEUGE')
        self.activate(p.locator('input[value=margin]'))
        self.activate(p.locator('#save'))
        self.choose('ein Lesezeichen setzen')
        self.assertIn('Lesezeichen gesetzt', p.locator('dialog').inner_text())
        p.keyboard.press('Escape')
        self.assertTrue(p.locator('#save').evaluate('el => el === document.activeElement'))
        self.enter('#headline', 'STUNDE')
        self.activate(p.locator('#save'))
        self.choose('Geschichte neu beginnen')
        self.choose('^Neu beginnen$')
        p.reload()
        self.activate(p.locator('#save'))
        self.choose('Lesezeichen laden')
        self.assertEqual(p.locator('#headline').input_value(), 'ZEUGE')
        self.assertTrue(p.locator('input[value=margin]').is_checked())
        self.assertEqual(self.errors, [])


if __name__ == '__main__':
    unittest.main()
