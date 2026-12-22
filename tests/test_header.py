import re
import unittest

from docsite import DIST, page, section


class Header(unittest.TestCase):
    def test_sign_in_and_products_on_every_kind_of_page(self):
        for route in ('/', '/work/quickstart/', '/keel/', '/dms/', '/portal/', '/superstar/', '/ai-gateway/'):
            head = section(page(route), 'header')
            self.assertIn('href="https://ops.surogate.ai"', head)
            self.assertIn('Surogate Agents', head)
            self.assertIn('Surogate Keel', head)
            self.assertIn('Surogate DMS', head)
            self.assertIn('Surogate Portal', head)
            self.assertIn('href="/superstar/"', head)
            self.assertIn('href="/ai-gateway/"', head)
            self.assertIn('data-docs="theme-toggle"', head)

    def test_current_product(self):
        work = section(page('/develop/'), 'header')
        self.assertRegex(work, r'aria-current="page"[^>]*>\s*Agents<')
        keel = section(page('/keel/quickstart/'), 'header')
        self.assertRegex(keel, r'aria-current="page"[^>]*>\s*Keel<')
        dms_quick = section(page('/dms/quickstart/'), 'header')
        self.assertRegex(dms_quick, r'aria-current="page"[^>]*>\s*DMS<')
        self.assertEqual(dms_quick.count('aria-current="page"'), 1)
        dms = section(page('/dms/'), 'header')
        self.assertRegex(dms, r'aria-current="page"[^>]*>\s*DMS<')
        self.assertEqual(dms.count('aria-current="page"'), 1)
        portal = section(page('/portal/console/users/'), 'header')
        self.assertRegex(portal, r'aria-current="page"[^>]*>\s*Portal<')
        self.assertEqual(portal.count('aria-current="page"'), 1)
        superstar = section(page('/superstar/playbooks/signals/'), 'header')
        self.assertRegex(superstar, r'aria-current="page"[^>]*>\s*Superstar<')
        self.assertEqual(superstar.count('aria-current="page"'), 1)
        gateway = section(page('/ai-gateway/api/chat-completions/'), 'header')
        self.assertRegex(gateway, r'aria-current="page"[^>]*>\s*AI Gateway<')
        self.assertEqual(gateway.count('aria-current="page"'), 1)
        self.assertNotIn('aria-current', section(page('/'), 'header'))

    def test_ai_gateway_follows_engine(self):
        head = section(page('/'), 'header')
        self.assertLess(head.index('href="/engine/"'), head.index('href="/ai-gateway/"'))
        self.assertLess(head.index('href="/ai-gateway/"'), head.index('href="/keel/"'))

    def test_no_social_icons(self):
        self.assertNotIn('x.com', page('/work/'))


if __name__ == '__main__':
    unittest.main()
