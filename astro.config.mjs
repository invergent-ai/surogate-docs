import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLinksValidator from 'starlight-links-validator';
import starlightLlmsTxt from 'starlight-llms-txt';
import starlightSidebarTopics from 'starlight-sidebar-topics';
import rehypeBlocks from './src/plugins/rehype-blocks.mjs';
import rehypeDiagrams from './src/plugins/rehype-diagrams.mjs';
import rehypeFigure from './src/plugins/rehype-figure.mjs';
import rehypeLead from './src/plugins/rehype-lead.mjs';
import rehypeTables from './src/plugins/rehype-tables.mjs';
import { PLAYBOOKS } from './src/data/superstar-playbooks.mjs';
import { engineSidebar } from './src/lib/engine-sidebar.mjs';
import { gatewayApiSidebar } from './src/lib/gateway-api.mjs';

const DESCRIPTION = 'Guides, tutorials and reference for Surogate Agents, Surogate Keel, Surogate DMS, Surogate Portal, Superstar, Surogate Engine and the llm.buzz AI Gateway.';

// Expressive Code shows a header strip only on titled blocks. Title every block with its fence language, so code
// gets the strip; plain-text blocks and blocks with no language get none.
function languageStrip() {
  return {
    name: 'language-strip',
    hooks: {
      preprocessMetadata: ({ codeBlock }) => {
        if (codeBlock.props.title) return;
        const lang = codeBlock.language;
        // A plain-text block gets no strip at all, rather than an empty one.
        if (lang && !['plaintext', 'txt', 'text'].includes(lang)) codeBlock.props.title = lang;
      },
    },
  };
}

// NOTE: `trailingSlash` and `build.format` are deliberately unset. Astro's
// defaults (directory format, trailing slash) are the only combination whose
// hrefs, canonical tags, sitemap entries and Pagefind results all agree on
// GitHub Pages. Setting `build.format: 'file'` bakes `.html` into every one of
// them. See specs/2026-07-30-docusaurus-to-starlight-design.md section 7.2.

export default defineConfig({
  site: 'https://docs.surogate.ai',
  // Screenshots get visible captions from their alt text; a short opening paragraph becomes the lead.
  markdown: {
    rehypePlugins: [rehypeBlocks, rehypeDiagrams, rehypeFigure, rehypeLead, rehypeTables],
  },
  // 13 /ops/* entries ported verbatim from the deleted docusaurus.config.js,
  // plus /search -- which was a real page under Algolia and sits in today's
  // sitemap, but does not exist under Pagefind's modal-only search.
  //
  // All destinations carry trailing slashes so no visitor takes two hops.
  //
  // These must stay static literals. Astro rejects prefix-rewriting wildcards
  // with InvalidRedirectDestination: only '/prefix/[...slug]': '/[...slug]' is
  // legal, and the parameter must literally be named `slug`.
  redirects: {
    // The Countdown kit was called "aha" for its first day (2026-12-02).
    '/engine/examples/kits/aha': '/engine/examples/kits/countdown/',
    // The AI Gateway section was first drafted at /gateway.
    '/gateway': '/ai-gateway/',
    '/ops': '/work/',
    '/ops/getting-started/quickstart': '/work/',
    '/ops/features/agents': '/develop/features/agents/',
    '/ops/features/skills': '/develop/features/skills-and-experts/',
    '/ops/features/knowledge-bases': '/develop/features/knowledge-bases/',
    '/ops/features/models': '/develop/features/models/',
    '/ops/features/datasets': '/develop/features/datasets/',
    '/ops/features/training': '/develop/features/training/',
    '/ops/features/evaluations': '/develop/features/evaluations/',
    '/ops/features/sessions': '/develop/features/sessions/',
    '/ops/features/compute': '/develop/features/compute/',
    '/ops/features/hub': '/develop/features/hub/',
    '/ops/features/templates': '/develop/tools/templates/',
    '/search': '/',
    // The Superstar tutorial videos showed the v1 app; the walk-throughs are now the use cases.
    '/superstar/tutorials': '/superstar/use-cases/',
    // Upstream renamed work/settings/settings.md to authentication.md. The old
    // URL is in the pre-migration sitemap, so point it at the renamed page
    // rather than letting it 404 — it has in fact been 404ing in production
    // already, because Docusaurus emitted work/settings.html beside a
    // work/settings/ directory and the directory wins on GitHub Pages.
    '/work/settings': '/work/settings/authentication/',
    // Developer pages that sat under Sites until the portal's guide split its config files into a
    // Developer section. Their old addresses are linked from outside, so they keep working.
    '/portal/sites/build-an-app': '/portal/developer/build-an-app/',
    '/portal/sites/develop-locally': '/portal/developer/develop-locally/',
    '/portal/sites/check-a-site': '/portal/developer/check-a-site/',
    '/portal/sites/previews': '/portal/developer/previews/',
    '/portal/sites/design': '/portal/developer/design/',
    '/portal/sites/agents': '/portal/developer/agents/',
  },
  integrations: [
    starlight({
      title: 'Surogate Docs',
      description: DESCRIPTION,
      logo: {
        light: './src/assets/logo-black.svg',
        dark: './src/assets/logo-white.svg',
        alt: 'Surogate',
        // The logo is a 3.1:1 wordmark that already reads "Surogate", so
        // rendering the site title beside it duplicates the word. The alt text
        // above carries the name for screen readers and when images fail.
        replacesTitle: true,
      },
      customCss: [
        // Self-hosted, replacing the render-blocking Google Fonts @import that
        // the old custom.css opened on every page load.
        '@fontsource/inter/400.css',
        '@fontsource/inter/500.css',
        '@fontsource/inter/600.css',
        '@fontsource/inter/700.css',
        '@fontsource/inter/800.css',
        '@fontsource/jetbrains-mono/400.css',
        '@fontsource/jetbrains-mono/600.css',
        './src/styles/tokens.css',
        './src/styles/custom.css',
      ],
      // Code stays dark in both themes, square, with no terminal window frames.
      // Every block gets a header strip: the fence's language, or blank, plus Copy.
      expressiveCode: {
        themes: ['github-dark-default'],
        useStarlightDarkModeSwitch: false,
        defaultProps: { frame: 'code' },
        plugins: [languageStrip()],
        styleOverrides: {
          borderRadius: '10px',
          borderColor: 'var(--d-line)',
          codeBackground: 'var(--d-codebg)',
          codeFontFamily: "'JetBrains Mono', ui-monospace, monospace",
          uiFontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif",
          frames: {
            frameBoxShadowCssValue: 'none',
            editorTabBarBackground: 'var(--d-codebg)',
            editorActiveTabBackground: 'var(--d-codebg)',
            editorActiveTabForeground: 'rgba(255, 255, 255, 0.6)',
            editorActiveTabIndicatorTopColor: 'transparent',
            editorActiveTabIndicatorBottomColor: 'transparent',
            editorTabBarBorderBottomColor: 'rgba(255, 255, 255, 0.08)',
          },
        },
      },
      lastUpdated: true,
      editLink: {
        baseUrl: 'https://github.com/invergent-ai/surogate-docs/edit/main/',
      },
      components: {
        Header: './src/components/Header.astro',
        ThemeSelect: './src/components/ThemeToggle.astro',
        Sidebar: './src/components/Sidebar.astro',
        PageTitle: './src/components/PageTitle.astro',
        PageSidebar: './src/components/PageSidebar.astro',
        Footer: './src/components/Footer.astro',
        Hero: './src/components/home/HomeHero.astro',
      },
      favicon: '/favicon.svg',
      // Turns any broken internal link or anchor into a build failure. This
      // replaces onBrokenLinks: 'warn', under which breakage was invisible --
      // and the remarkConfig with remark-validate-links, which was configured
      // but never wired into the build at all.
      // starlight-llms-txt emits llms.txt / llms-full.txt. There was no
      // AI-crawler surface before, and this is documentation about building
      // agents.
      plugins: [
        starlightLinksValidator(),
        // The AI Gateway gets a set of its own: llm.buzz's callers and their agents want its pages without the rest.
        starlightLlmsTxt({
          customSets: [
            {
              label: 'AI Gateway',
              description: 'the llm.buzz API, its guides and its reference, without the other products',
              paths: ['ai-gateway', 'ai-gateway/**'],
            },
          ],
          optionalLinks: [
            {
              label: 'llm.buzz OpenAPI document',
              url: 'https://docs.surogate.ai/ai-gateway/openapi.json',
              description: 'every route of the AI Gateway API reference, as OpenAPI 3.1',
            },
          ],
        }),
        // One sidebar per track. Work and Develop are Surogate Agents; Surogate Keel, Surogate DMS, Surogate Portal, Superstar, Surogate Engine and the AI Gateway are their own products.
        // Each topic's items are the track's former sidebar group, unchanged and in order.
        starlightSidebarTopics([
        {
          id: 'work',
          label: 'Work',
          link: '/work/',
          items: [
            'work',
            'work/quickstart',
            'work/whats-new',
            {
              label: 'Agents',
              collapsed: true,
              items: [
                'work/workflow/run-agent',
                'work/workflow/work-with-documents',
                'work/workflow/configure-agent',
                'work/workflow/publish-agent',
                'work/workflow/landing-page',
                'work/workflow/governance',
                'work/workflow/intents',
                'work/tools/chat',
                'work/tools/office-documents',
                'work/tools/whiteboard',
                'work/tools/commands',
                'work/tools/goals',
                'work/tools/missions',
                'work/tools/scheduled-work',
                'work/tools/programs',
                'work/tools/programs-team',
                'work/tools/programs-api',
                'work/tools/deep-research',
                'work/tools/code',
                'work/tools/sub-agents',
                'work/tools/inbox',
                'work/workflow/improve-agent',
                'work/workflow/simulate',
              ],
            },
            'work/workflow/review-sessions',
            {
              label: 'Skills & Tools',
              collapsed: true,
              items: [
                'work/library/skills',
                'work/library/mcp-servers',
                'work/library/integrations',
                'work/workflow/templates',
              ],
            },
            'work/library/knowledge-bases',
            {
              label: 'Channels',
              collapsed: true,
              items: [
                'work/channels/web',
                'work/channels/slack',
                'work/channels/telegram',
                'work/channels/whatsapp',
                'work/channels/discord',
                'work/channels/teams',
                'work/channels/voice',
                'work/channels/website-widget',
                'work/channels/website-widget-accessibility',
                'work/channels/signed-in-visitors',
                'work/channels/users',
                'work/channels/self-registration',
                'work/channels/proactive',
              ],
            },
            {
              label: 'Surogate Desktop',
              collapsed: true,
              items: [
                'work/desktop/get-started',
                'work/desktop/overview',
                'work/desktop/projects',
              ],
            },
            {
              label: 'Settings',
              collapsed: true,
              items: [
                'work/settings/profile',
                'work/settings/authentication',
                'work/settings/sign-in',
                'work/settings/usage',
                'work/settings/billing',
                'work/settings/members',
                'work/settings/audit',
                'work/settings/security',
                'work/settings/vault',
              ],
            },
            'work/tools/copilot',
            'work/monetize',
            'work/use-cases',
            {
              label: 'Reference',
              collapsed: true,
              items: ['work/reference/glossary', 'work/reference/security-and-privacy', 'work/reference/faq'],
            },
          ],
        },
        {
          id: 'develop',
          label: 'Develop',
          link: '/develop/',
          items: [
            'develop',
            'develop/quickstart',
            {
              label: 'The builder loop',
              collapsed: true,
              items: [
                'develop/loop/overview',
                'develop/loop/build',
                'develop/loop/observe',
                'develop/loop/train',
                'develop/loop/redeploy',
              ],
            },
            'develop/tools/dashboard',
            // Surfaced for the first time: linked four times from prose and the
            // target of the /ops/features/agents redirect, but absent from
            // every Docusaurus sidebar.
            'develop/features/agents',
            'develop/features/sessions',
            'develop/features/models',
            'develop/features/playground',
            'develop/features/hub',
            'develop/features/datasets',
            'develop/features/training',
            'develop/features/evaluations',
            {
              label: 'Compute',
              collapsed: true,
              items: [
                'develop/features/compute',
                'develop/features/connect-compute',
              ],
            },
            {
              label: 'Skills & knowledge',
              collapsed: true,
              items: [
                'develop/features/skills-and-experts',
                'develop/features/skill-canvas',
                'develop/features/skill-optimization',
                'develop/features/knowledge-bases',
                'develop/features/precedents',
                'develop/features/mcp-and-vault',
                'develop/features/byo-llm',
              ],
            },
            {
              label: 'Agent capabilities',
              collapsed: true,
              items: [
                'develop/features/memory',
                'develop/features/browser',
                'develop/features/browser-profiles',
                'develop/features/media-generation',
              ],
            },
            {
              label: 'Tools',
              collapsed: true,
              items: ['develop/tools/copilot', 'develop/tools/templates'],
            },
            'develop/use-cases',
            {
              label: 'Reference',
              collapsed: true,
              items: [
                'develop/reference/runtime-architecture',
                'develop/reference/tool-catalog',
                'develop/reference/event-types',
                'develop/reference/background-jobs',
                'develop/reference/app-tokens',
                'develop/reference/coordination',
                'develop/reference/licenses',
                'develop/reference/glossary',
              ],
            },
          ],
        },
        {
          id: 'keel',
          label: 'Surogate Keel',
          link: '/keel/',
          items: [
            'keel',
            'keel/whats-new',
            'keel/concepts',
            'keel/quickstart',
            'keel/quickstart-business',
            {
              label: 'Examples',
              collapsed: true,
              items: [
                'keel/examples/mortgage-pre-approval',
                'keel/examples/ad-hoc-circuit',
                'keel/examples/link-a-dms-document',
                'keel/examples/external-sync',
              ],
            },
            {
              label: 'Keel Builder',
              collapsed: true,
              items: [
                'keel/builder/sign-in',
                'keel/builder/overview',
                'keel/builder/case-types',
                'keel/builder/drafts',
                'keel/builder/designer-agent',
                'keel/builder/workflow',
                'keel/builder/steps',
                'keel/builder/flow-nodes',
                'keel/builder/data',
                'keel/builder/forms',
                'keel/builder/scenarios',
                'keel/builder/connections',
                'keel/builder/case-type-settings',
                'keel/builder/versions',
                'keel/builder/publish',
                'keel/builder/processes',
                'keel/builder/rules',
                'keel/builder/queues',
                'keel/builder/agents',
                'keel/builder/knowledge',
                'keel/builder/settings',
              ],
            },
            {
              label: 'The business app',
              collapsed: true,
              items: [
                'keel/business/sign-in',
                'keel/business/work',
                'keel/business/settings',
                'keel/business/queues',
                'keel/business/cases',
                'keel/business/open-case',
                'keel/business/processes',
                'keel/business/open-process',
                'keel/business/case-agent',
                'keel/business/agents',
                'keel/business/watch',
                'keel/business/supervisors',
                'keel/business/overview',
                'keel/business/audit',
              ],
            },
            'keel/processes',
            {
              label: 'Reference',
              collapsed: true,
              items: [
                'keel/reference/glossary',
                'keel/reference/node-kinds',
                'keel/reference/roles',
                'keel/reference/accessibility',
                'keel/reference/language',
                'keel/reference/api',
                'keel/reference/license',
                'keel/reference/faq',
              ],
            },
          ],
        },
        {
          id: 'dms',
          label: 'Surogate DMS',
          link: '/dms/',
          items: [
            'dms',
            'dms/whats-new',
            'dms/concepts',
            'dms/quickstart',
            'dms/quickstart-admin',
            'dms/quickstart-capture',
            {
              label: 'Examples',
              collapsed: true,
              items: [
                'dms/examples/contract',
                'dms/examples/new-department',
                'dms/examples/selection-and-handover',
                'dms/examples/loan-file-with-keel',
                'dms/examples/incoming-mail',
              ],
            },
            {
              label: 'Daily work',
              collapsed: true,
              items: [
                'dms/work/sign-in',
                'dms/work/my-desk',
                'dms/work/my-register',
                'dms/work/library',
                'dms/work/templates',
                'dms/work/upload',
                'dms/work/review-proposals',
                'dms/work/document-page',
                'dms/work/viewer',
                'dms/work/versions',
                'dms/work/lifecycle',
                'dms/work/search',
                'dms/work/comments',
                'dms/work/signing',
                'dms/work/signing-app',
                'dms/work/signing-folder',
                'dms/work/favorites-and-collections',
                'dms/work/personal-data',
                'dms/work/anonymization',
                'dms/work/workflows',
                'dms/work/registry',
                'dms/work/registry-lists',
                'dms/work/emergency-register',
                'dms/work/physical-handovers',
                'dms/work/correspondents',
                'dms/work/capture',
                'dms/work/capture-inbox',
                'dms/work/capture-validate',
              ],
            },
            {
              label: 'Archive',
              collapsed: true,
              items: ['dms/archive/overview', 'dms/archive/selection', 'dms/archive/handover', 'dms/archive/physical-archive', 'dms/archive/reports', 'dms/archive/statistics'],
            },
            {
              label: 'Administration',
              collapsed: true,
              items: [
                'dms/admin/org-chart',
                'dms/admin/people',
                'dms/admin/roles',
                'dms/admin/document-types',
                'dms/admin/attribute-library',
                'dms/admin/folders',
                'dms/admin/nomenclator',
                'dms/admin/registers',
                'dms/admin/capture-channels',
                'dms/admin/separator-sheets',
                'dms/admin/capture-templates',
                'dms/admin/capture-connections',
                'dms/admin/templates',
                'dms/admin/capture-flows',
                'dms/admin/audit-log',
                'dms/admin/email',
                'dms/admin/notifications',
                'dms/admin/signatures',
                'dms/admin/signing-app',
                'dms/admin/keel-integration',
                'dms/admin/search-index',
                'dms/admin/it-guides',
              ],
            },
            {
              label: 'Reference',
              collapsed: true,
              items: ['dms/reference/roles', 'dms/reference/glossary', 'dms/reference/faq'],
            },
          ],
        },
        {
          id: 'portal',
          label: 'Surogate Portal',
          link: '/portal/',
          items: [
            'portal',
            'portal/whats-new',
            'portal/quickstart',
            {
              label: 'The console',
              collapsed: false,
              items: [
                { label: 'Get in', collapsed: true, items: ['portal/console/sign-in', 'portal/console/account', 'portal/console/tokens'] },
                { label: 'People and access', collapsed: true, items: ['portal/console/users', 'portal/console/invitations', 'portal/console/groups', 'portal/console/roles', 'portal/console/user-fields', 'portal/console/organizations', 'portal/console/access', 'portal/console/service-accounts', 'portal/console/sign-in-policy'] },
                { label: 'Single sign-on and directories', collapsed: true, items: ['portal/console/sign-in-providers', 'portal/console/directories', 'portal/console/group-mappings', 'portal/console/scim'] },
                { label: 'Sites and pages', collapsed: true, items: ['portal/console/sites', 'portal/console/pages', 'portal/console/studio', 'portal/console/versions', 'portal/console/proposals', 'portal/console/collaboration'] },
                { label: 'Content', collapsed: true, items: ['portal/console/content', 'portal/console/moderation', 'portal/console/content-types', 'portal/console/vocabularies', 'portal/console/libraries', 'portal/console/folders', 'portal/console/files', 'portal/console/search'] },
                { label: 'Forms and automation', collapsed: true, items: ['portal/console/forms', 'portal/console/flows', 'portal/console/workflows', 'portal/console/guides', 'portal/console/apps', 'portal/console/events', 'portal/console/connectors', 'portal/console/integrations'] },
                { label: 'Data', collapsed: true, items: ['portal/console/data', 'portal/console/data-console'] },
                { label: 'Run the platform', collapsed: true, items: ['portal/console/operate', 'portal/console/audit', 'portal/console/security', 'portal/console/tenants'] },
              ],
            },
            {
              label: 'Sites',
              collapsed: true,
              items: [
                { label: 'Pages and layout', collapsed: true, items: ['portal/sites/permissions', 'portal/sites/apps', 'portal/sites/layouts', 'portal/sites/menus', 'portal/sites/seo', 'portal/sites/accessibility', 'portal/sites/analytics', 'portal/sites/search', 'portal/sites/personalization', 'portal/sites/experiments'] },
                { label: 'Community and content', collapsed: true, items: ['portal/sites/content-types', 'portal/sites/blogs', 'portal/sites/wiki', 'portal/sites/forums', 'portal/sites/announcements', 'portal/sites/polls', 'portal/sites/calendar', 'portal/sites/comments', 'portal/sites/activity', 'portal/sites/notifications', 'portal/sites/documents', 'portal/sites/guides', 'portal/sites/listings', 'portal/sites/maps', 'portal/sites/kpis', 'portal/sites/embedded-content', 'portal/sites/assistants'] },
                { label: 'Forms and records', collapsed: true, items: ['portal/sites/forms', 'portal/sites/form-field-types', 'portal/sites/form-fields', 'portal/sites/model-forms', 'portal/sites/model-lines-states', 'portal/sites/model-logic', 'portal/sites/data-models', 'portal/sites/data-sources', 'portal/sites/row-access', 'portal/sites/values'] },
                { label: 'Actions and automation', collapsed: true, items: ['portal/sites/actions', 'portal/sites/document-actions', 'portal/sites/database-actions', 'portal/sites/file-management', 'portal/sites/people-actions', 'portal/sites/portal-actions', 'portal/sites/flows', 'portal/sites/jobs', 'portal/sites/endpoints', 'portal/sites/environments', 'portal/sites/web-pages'] },
                { label: 'Other systems', collapsed: true, items: ['portal/sites/connectors', 'portal/sites/crm', 'portal/sites/marketing', 'portal/sites/payments', 'portal/sites/google-drive', 'portal/sites/microsoft-365', 'portal/sites/keel', 'portal/sites/security'] },
              ],
            },
            {
              label: 'Reference',
              collapsed: true,
              items: ['portal/reference/roles'],
            },
            {
              label: 'Developer',
              collapsed: true,
              items: [
                { label: 'Overview', slug: 'portal/developer' },
                { label: 'Set up', collapsed: true, items: ['portal/developer/develop-locally', 'portal/developer/check-a-site', 'portal/developer/previews', 'portal/developer/agents', 'portal/developer/command-line', 'portal/developer/platform-api', 'portal/developer/executor'] },
                { label: 'Build a site', collapsed: true, items: ['portal/developer/build-an-app', 'portal/developer/apps', 'portal/developer/design', 'portal/developer/layouts', 'portal/developer/permissions', 'portal/developer/content-types', 'portal/developer/seo', 'portal/developer/search', 'portal/developer/personalization', 'portal/developer/experiments'] },
                { label: 'Forms and data', collapsed: true, items: ['portal/developer/forms', 'portal/developer/form-fields', 'portal/developer/data-models', 'portal/developer/data-sources', 'portal/developer/data-console', 'portal/developer/values', 'portal/developer/listings', 'portal/developer/maps', 'portal/developer/kpis'] },
                { label: 'Actions', collapsed: true, items: ['portal/developer/actions', 'portal/developer/document-actions', 'portal/developer/file-management', 'portal/developer/people-actions', 'portal/developer/portal-actions', 'portal/developer/flows', 'portal/developer/jobs', 'portal/developer/endpoints', 'portal/developer/environments', 'portal/developer/web-pages', 'portal/developer/files', 'portal/developer/invitations'] },
                { label: 'Community and content', collapsed: true, items: ['portal/developer/blogs', 'portal/developer/wiki', 'portal/developer/forums', 'portal/developer/announcements', 'portal/developer/polls', 'portal/developer/calendar', 'portal/developer/comments', 'portal/developer/activity', 'portal/developer/notifications', 'portal/developer/documents', 'portal/developer/guides', 'portal/developer/embedded-content', 'portal/developer/assistants'] },
                { label: 'Other systems', collapsed: true, items: ['portal/developer/connectors', 'portal/developer/crm', 'portal/developer/marketing', 'portal/developer/payments', 'portal/developer/google-drive', 'portal/developer/microsoft-365', 'portal/developer/keel', 'portal/developer/security'] },
              ],
            },
          ],
        },
        {
          // Synced from the engine repo's docs/ by scripts/sync-engine-docs.mjs; edit them there.
          id: 'engine',
          label: 'Surogate Engine',
          link: '/engine/',
          items: [
            // Grouped by what the reader is trying to do, not by the engine repo's folders; page URLs keep the folders.
            ...engineSidebar([
              ['', 'Overview'],
              ['appendix/release-notes', "What's new"],
              { label: 'Get started', collapsed: false, items: [
                ['getting-started/installation', 'Install'],
                ['getting-started/training-modes', 'Choose a training method'],
                ['getting-started/models', 'Models'],
                ['examples', 'All examples'],
                ['examples/recipes', 'All recipes'],
              ] },
              { label: 'Train', collapsed: false, items: [
                { label: 'Fine-tuning (SFT)', collapsed: true, items: [
                  ['learn/fine-tuning', 'Fine-tuning from zero'],
                  ['getting-started/quickstart-sft', 'SFT quickstart'],
                  ['guides/qlora', 'LoRA and QLoRA'],
                  ['examples/sft/qwen3-lora', 'Qwen3 with LoRA'],
                  ['examples/sft/qwen3-qlora', 'Qwen3 with QLoRA'],
                  ['examples/sft/qwen3moe-lora', 'Qwen3 MoE with QLoRA'],
                  ['guides/minicpm5-spark', 'MiniCPM5 and Spark-X2.5'],
                  ['guides/nemochonk', 'NemoChonk-Nano'],
                  ['examples/recipes/sft-glm', 'Tiny GLM-5.3-Flash'],
                ] },
                { label: 'Preferences (DPO)', collapsed: true, items: [
                  ['learn/preference-training', 'Preference training from zero'],
                  ['getting-started/quickstart-dpo', 'DPO quickstart'],
                  ['examples/recipes/dpo', 'DPO recipes'],
                ] },
                { label: 'Reinforcement learning', collapsed: true, items: [
                  ['learn/reinforcement-learning', 'RL from zero'],
                  ['getting-started/quickstart-grpo', 'GRPO quickstart'],
                  ['guides/rl-training', 'GRPO training'],
                  ['guides/rl-environments', 'Environments and rewards'],
                  ['guides/rl-colocate', 'GRPO on one GPU'],
                  ['examples/recipes/grpo', 'GPU layouts'],
                  ['examples/recipes/ruler', 'A RULER judge as reward'],
                  ['examples/grpo/grpo', 'GRPO end to end'],
                ] },
                { label: 'GRPO kits', collapsed: true, items: [
                  ['examples/kits', 'The six kits'],
                  ['examples/kits/countdown', 'Countdown: reasoning'],
                  ['examples/kits/phone', 'Phone actions: tool calls'],
                  ['examples/kits/guard', 'Policy guard: classification'],
                  ['examples/kits/extract', 'Extraction: text to JSON'],
                  ['examples/kits/mcp', 'MCP agent: tools over MCP'],
                  ['examples/kits/research', 'Pocket researcher: search your documents'],
                ] },
                { label: 'Pretraining', collapsed: true, items: [
                  ['getting-started/quickstart-pretraining', 'Quickstart'],
                  ['examples/pt/qwen3', 'Pretrain Qwen3'],
                  ['examples/recipes/pt', 'Pretraining recipes'],
                ] },
                { label: 'Distillation', collapsed: true, items: [
                  ['guides/distillation', 'Knowledge distillation'],
                  ['examples/recipes/distillation', 'Offline distillation'],
                  ['examples/recipes/turnopd', 'Multi-turn on-policy'],
                ] },
              ] },
              { label: 'Training settings', collapsed: true, items: [
                ['guides/configuration', 'Config files'],
                ['guides/datasets', 'Datasets'],
                ['examples/recipes/datasets', 'Local datasets'],
                ['guides/precision-and-recipes', 'Precision'],
                ['guides/optimizers', 'Optimizers'],
                ['guides/moe', 'Mixture-of-experts models'],
                ['guides/long-context', 'Long context'],
                ['examples/recipes/training', 'Training features'],
              ] },
              { label: 'Scale and speed', collapsed: true, items: [
                ['learn/gpus', 'GPUs from zero'],
                ['guides/memory', 'Fit in memory'],
                ['guides/offloading', 'Offloading'],
                ['guides/performance', 'Speed'],
                ['guides/multi-gpu', 'Multiple GPUs'],
                ['guides/multi-node', 'Multiple machines'],
                ['guides/storage', 'Shared storage'],
                ['guides/dispatch-pp', 'Pipeline parallelism'],
              ] },
              { label: 'Monitor and debug', collapsed: true, items: [
                ['guides/metrics', 'Metrics'],
                ['guides/debugging', 'Debugging'],
              ] },
              { label: 'Serve', collapsed: true, items: [
                ['inference', 'Overview'],
                ['inference/serving-models', 'Serve a model'],
                ['inference/cli', 'Command line'],
                ['inference/api', 'OpenAI-compatible API'],
                ['inference/decisions', 'Decisions API'],
                ['examples/recipes/serve', 'Serving recipes'],
                ['inference/speech', 'Romanian speech recognition'],
                ['inference/tts', 'Romanian text to speech'],
                ['inference/turns', 'Turn detection'],
                ['inference/cpu-kernels', 'Speech on CPU: validation'],
                ['inference/stt-cpu-kernels', 'Speech on CPU: measurements'],
              ] },
              { label: 'Under the hood', collapsed: true, items: [
                ['about/how-it-works', 'How training works'],
                ['about/adaptive-training', 'Adaptive training'],
                ['about/automatic-differentiation', 'Automatic differentiation'],
                ['about/dsl', 'Model DSL'],
              ] },
              { label: 'Reference', collapsed: true, items: [
                ['reference/config', 'Config options'],
                ['reference/cli', 'Command line'],
                ['reference/python-api', 'Python API'],
                ['reference/benchmarks', 'Benchmarks'],
                ['reference/candidate-loss', 'Candidate-only loss'],
                ['reference/glm-dsa-kernels', 'GLM DSA kernels: external review'],
              ] },
              { label: 'Help', collapsed: true, items: [
                ['appendix/faq', 'FAQ'],
                ['appendix/glossary', 'Glossary'],
                ['appendix/compatibility', 'Compatibility'],
              ] },
            ]),
          ],
        },
        {
          // The API reference pages are built from src/data/ai-gateway/openapi.json (npm run gateway:api), and
          // so is their part of this sidebar.
          id: 'ai-gateway',
          label: 'AI Gateway',
          link: '/ai-gateway/',
          items: [
            'ai-gateway',
            'ai-gateway/whats-new',
            'ai-gateway/quickstart',
            {
              label: 'Get started',
              collapsed: true,
              items: ['ai-gateway/choosing-an-api', 'ai-gateway/from-openrouter'],
            },
            {
              label: 'Coding agents',
              collapsed: true,
              items: ['ai-gateway/coding-agents', 'ai-gateway/claude-code', 'ai-gateway/codex', 'ai-gateway/opencode', 'ai-gateway/cline-kilo-roo'],
            },
            {
              label: 'APIs',
              collapsed: true,
              items: [
                'ai-gateway/chat-completions',
                'ai-gateway/responses',
                'ai-gateway/messages',
                'ai-gateway/embeddings',
                'ai-gateway/images',
                'ai-gateway/audio',
                'ai-gateway/decisions',
              ],
            },
            {
              label: 'Text generation',
              collapsed: true,
              items: [
                'ai-gateway/tools-and-structured-output',
                'ai-gateway/streaming',
                'ai-gateway/reasoning',
                'ai-gateway/images-in-requests',
                'ai-gateway/prompt-caching',
              ],
            },
            {
              label: 'How llm.buzz works',
              collapsed: true,
              items: [
                'ai-gateway/authentication',
                'ai-gateway/models-and-routing',
                'ai-gateway/pricing',
                'ai-gateway/usage-and-limits',
                'ai-gateway/retries-and-idempotency',
                'ai-gateway/errors',
              ],
            },
            {
              label: 'Guides',
              collapsed: true,
              items: [
                'ai-gateway/guides',
                'ai-gateway/guides/cheapest-models-for-coding-agents',
                'ai-gateway/guides/eu-only-inference',
                'ai-gateway/guides/routing-and-failover-for-agents',
                'ai-gateway/guides/vision-and-image-pipelines',
                'ai-gateway/guides/batch-jobs',
                'ai-gateway/guides/listing-your-model-as-a-provider',
              ],
            },
            { label: 'API reference', collapsed: true, items: gatewayApiSidebar() },
          ],
        },
        {
          id: 'superstar',
          label: 'Superstar',
          link: '/superstar/',
          items: [
            'superstar',
            'superstar/whats-new',
            'superstar/quickstart',
            'superstar/how-it-works',
            {
              label: 'Use it',
              collapsed: true,
              items: [
                'superstar/needs-you',
                'superstar/posts-and-calendar',
                'superstar/composer',
                'superstar/notifications',
                'superstar/my-tasks',
                'superstar/signals',
                'superstar/engagement',
                'superstar/pipeline',
                'superstar/results',
                'superstar/crew',
                'superstar/pages-and-archive',
                'superstar/search-and-shortcuts',
              ],
            },
            {
              label: 'Set up',
              collapsed: true,
              items: ['superstar/setup', 'superstar/permissions', 'superstar/plans'],
            },
            {
              label: 'Use cases',
              collapsed: true,
              items: [
                'superstar/use-cases',
                'superstar/use-cases/founder-led-company',
                'superstar/use-cases/target-accounts',
                'superstar/use-cases/several-identities',
                'superstar/use-cases/same-day-replies',
                'superstar/use-cases/launch-week',
                'superstar/use-cases/client-onboarding',
              ],
            },
            'superstar/playbooks',
            ...['Sales', 'Marketing', 'Content', 'Growth ops'].map((grp) => ({
              label: `${grp} playbooks`,
              collapsed: true,
              items: PLAYBOOKS.filter((p) => p.grp === grp).map((p) => `superstar/playbooks/${p.id}`),
            })),
            'superstar/prompts',
            {
              label: 'Reference',
              collapsed: true,
              items: ['superstar/agent-tools', 'superstar/safety-and-limits', 'superstar/outreach-rules', 'superstar/faq'],
            },
          ],
        },
      ]),
      ],
      head: [
        // The old config pointed favicon at img/favicon.ico and the social
        // cards at /img/social-card.jpg. Neither file ever existed, so the
        // site shipped with no favicon and broken share previews. Both are
        // now real brand assets.
        {
          tag: 'link',
          attrs: { rel: 'icon', href: '/favicon.png', type: 'image/png' },
        },
        {
          tag: 'script',
          attrs: {
            async: true,
            src: 'https://www.googletagmanager.com/gtag/js?id=G-7YRDGYZN0R',
          },
        },
        {
          tag: 'script',
          content:
            'window.dataLayer=window.dataLayer||[];' +
            'function gtag(){dataLayer.push(arguments);}' +
            "gtag('js',new Date());gtag('config','G-7YRDGYZN0R');",
        },
        {
          tag: 'meta',
          attrs: {
            name: 'keywords',
            content:
              'Surogate, Surogate Agents, Surogate Keel, Surogate DMS, Surogate Portal, portal platform, AI agents, agent platform, business processes, case management, document management, records management, archive, MCP, fine-tuning, documentation',
          },
        },
        {
          tag: 'meta',
          attrs: {
            property: 'og:image',
            content: 'https://docs.surogate.ai/og-card.jpg',
          },
        },
        { tag: 'meta', attrs: { property: 'og:image:alt', content: 'Surogate' } },
        { tag: 'meta', attrs: { property: 'og:locale', content: 'en_US' } },
        // Starlight's head builder emits og:title and og:description but NOT
        // the twitter: equivalents, so these are kept explicitly rather than
        // dropped as redundant.
        {
          tag: 'meta',
          attrs: { name: 'twitter:card', content: 'summary_large_image' },
        },
        { tag: 'meta', attrs: { name: 'twitter:site', content: '@surogate_ai' } },
        {
          tag: 'meta',
          attrs: { name: 'twitter:creator', content: '@surogate_ai' },
        },
        {
          tag: 'meta',
          attrs: { name: 'twitter:title', content: 'Surogate Docs' },
        },
        {
          tag: 'meta',
          attrs: {
            name: 'twitter:description',
            content: DESCRIPTION,
          },
        },
        {
          tag: 'meta',
          attrs: {
            name: 'twitter:image',
            content: 'https://docs.surogate.ai/og-card.jpg',
          },
        },
      ],

    }),
  ],
});
