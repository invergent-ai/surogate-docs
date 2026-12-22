import re
import unittest

from docsite import DIST, page, section

TASKS = [
    ('Deploy a customer-support agent in 10 minutes', '/work/use-cases/#a-support-agent-for-your-website'),
    ('Add Slack so your team can chat with the same agent', '/work/use-cases/#the-same-agent-in-slack'),
    ('Build a knowledge base from your help pages', '/work/use-cases/#add-your-help-pages'),
    ('Fine-tune an expert from your agent', '/develop/use-cases/#fine-tune-an-expert-from-your-traffic'),
    ('Run batch jobs through the API', '/develop/use-cases/#integrate-via-the-api-channel-for-batch-jobs'),
    ('Build a loan request and work your first case', '/keel/quickstart/'),
    ('Route cases by amount with a decision table', '/keel/builder/rules/'),
    ('Give a team a queue with a serving order', '/keel/builder/queues/'),
    ('Let an agent work a step and ask when unsure', '/keel/business/agents/'),
    ('Test a case type with scenarios before you publish', '/keel/builder/scenarios/'),
    ('File your first document and find it again', '/dms/quickstart/'),
    ('Have a contract signed and approved', '/dms/examples/contract/'),
    ('Set up a new department with its roles and types', '/dms/examples/new-department/'),
    ('Select the dosare whose term has ended', '/dms/archive/selection/'),
    ('Scan the incoming mail and file each letter by rules', '/dms/examples/incoming-mail/'),
    ('Sign in to the console and add your first user', '/portal/quickstart/'),
    ('Let people sign in with their organisation account', '/portal/console/sign-in-providers/'),
    ('Build your organisation chart', '/portal/console/organizations/'),
    ('Create a token for the command line', '/portal/console/tokens/'),
    ('Give a new tenant its first administrator', '/portal/console/tenants/'),
    ('Get from sign-up to your first post', '/superstar/quickstart/'),
    ('Answer everyone who writes to you, the same day', '/superstar/playbooks/inbound-leads/'),
    ('Find a reason to write to an account now', '/superstar/playbooks/signals/'),
    ('Write to someone with a real reason, never a sequence', '/superstar/playbooks/cold-outbound/'),
    ('Follow up after a call, with the next step and a date', '/superstar/playbooks/follow-ups/'),
    ('Make your first call with the SDK you already use', '/ai-gateway/quickstart/'),
    ('Run Claude Code on any model', '/ai-gateway/claude-code/'),
    ('Move from OpenRouter without rewriting your code', '/ai-gateway/from-openrouter/'),
    ('Keep every request on providers in the EU', '/ai-gateway/guides/eu-only-inference/'),
    ('Retry a failed request without paying twice', '/ai-gateway/retries-and-idempotency/'),
]


class Home(unittest.TestCase):
    def setUp(self):
        self.doc = page('/')

    def test_hero(self):
        self.assertIn('Surogate documentation', self.doc)
        self.assertIn('Guides, tutorials and reference for Surogate Agents, Surogate Keel, Surogate DMS, Surogate Portal, Superstar, Surogate Engine and the llm.buzz AI Gateway.', self.doc)

    def test_product_cards(self):
        self.assertEqual(self.doc.count('data-docs="product-card"'), 7)
        self.assertIn('Seven products, built to work together.', self.doc)
        for href in ('href="/work/"', 'href="/work/quickstart/"', 'href="/keel/"', 'href="/keel/quickstart/"', 'href="/dms/"', 'href="/dms/quickstart/"',
                     'href="/portal/"', 'href="/portal/quickstart/"', 'href="/superstar/"', 'href="/superstar/quickstart/"',
                     'href="/ai-gateway/"', 'href="/ai-gateway/quickstart/"'):
            self.assertIn(href, self.doc)

    def test_tasks_link_to_real_sections(self):
        for title, href in TASKS:
            self.assertRegex(self.doc, rf'href="{re.escape(href)}"[^>]*>[\s\S]*?{re.escape(title)}')
            path, _, anchor = href.partition('#')
            if anchor:
                self.assertIn(f'id="{anchor}"', page(path))

    def test_help_band(self):
        band = section(self.doc, 'help-band')
        self.assertIn('surogate@invergent.ai', band)
        self.assertIn('href="/work/whats-new/"', band)
        self.assertNotIn('API reference', band)

    def test_phone_menu_on_home(self):
        # The home page has no sidebar, so Starlight gives it no menu button on phones; the header adds one.
        self.assertRegex(self.doc, r'<details class="mnav[^"]*"')
        for product in ('Surogate Agents', 'Surogate Engine', 'Surogate Keel', 'Surogate DMS', 'Surogate Portal', 'Superstar'):
            self.assertRegex(self.doc, rf'class="mnav[\s\S]*?>{product}</a>')
        self.assertNotIn('class="mnav', page('/work/'))

    def test_old_home_is_gone(self):
        for old in ('Multiply yourself', 'Vibecode', 'The improvement loop'):
            self.assertNotIn(old, self.doc)


if __name__ == '__main__':
    unittest.main()
