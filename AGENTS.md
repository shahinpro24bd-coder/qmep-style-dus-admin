## Backend

Plain Supabase only (Auth, Postgres, Storage) — no third-party auth/backend wrapper. Env: SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, SUPABASE_SERVICE_ROLE_KEY (server only), VITE_SUPABASE_URL, VITE_SUPABASE_PUBLISHABLE_KEY. Schema lives in supabase/schema.sql; secrets never go in the repo.

## Project rules (DUS website)
- Site photos live in `public/media/`; field photos are registered once in `realPhotos` (src/lib/verified-reports.ts) with source credit. Why: provenance stays in one place.
- Every visible string goes through `tr()` / `<T d="English" />`; the English text is the key and its Bangla lives in `src/lib/bn.ts`. Why: the language toggle switches the whole site and `src/test/i18n.test.ts` checks Bangla coverage.
- The chosen language is a cookie read by `getLang` in the root loader. Why: no flash of English.
- Site styling is Bootstrap template CSS in public/vendor plus prefixed classes in src/styles.css; follow that instead of Tailwind utilities. Why: sections stay consistent.
- Admin mirrors the QMEP admin: dashboard tabs in `_authenticated/admin.tsx`, on-page editor in `_authenticated/admin_.pages.$page.tsx`, business tables in `components/admin/Business.tsx`. Why: owner wants both admins identical, only DUS info differs.
- Page bodies live in `src/components/site/pages/*` and route files only add head(); new pages must be added to `editorPages` and `sitePages`. Why: the page editor renders the same components.
- Edits are stored in `site_content` as `text:<English>` (en+bn), `image:<field>` and `list:faqs` (JSON); `<T>` and `<Img>` become editable inside `EditContext`. Why: one content model for site, dashboard and page editor.
- Admin sign-in is Supabase Auth username/password with `has_role` admin check; there is NO default/public credential and none may be added. Footer Admin button links to `/auth`. Admin UI is editing-only (pages/contact/services/FAQs/account); no counts, accounting or lead inbox shown.
- Uploaded images go to the private `site-media` bucket under `uploads/` and are served via `/api/public/media/*`. Why: no public buckets needed.
