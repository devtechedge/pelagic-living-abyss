# PELAGIC: The Living Abyss - Phase A+B Audit and Completion Prompt (10,100 chars target)

## Mission
Act as nitpicky QA engineer, product manager, VC head, and engineering manager. Audit and finish GitHub + Vercel for devtechedge/pelagic-living-abyss so /github-repo-presentation Phase A and B are fully implemented. No review/permission pauses. Verify and ship. Touch no other repo.

## Baseline (2 Dec 2026)
- Repo: https://github.com/devtechedge/pelagic-living-abyss (public MIT, main). Live: https://pelagic-living-abyss.vercel.app HTTP 200, Vercel prj_2xGnkUeWVjpqDwz4d8tPvwThLch2 devtechedge1 READY/aliased.
- Local pass: lint/typecheck/test(4 files,12)/build. CI green. Stack: Next 15.5, React 19, TS, Three/R3F/Drei, Zustand, Tailwind v4, Vitest.
- Gaps: About 66 chars; no topics/release/branch protection/Dependabot/CI badge; README not skeleton-aligned; no overlay scrollbars; no light/dark toggle; no GitHub social preview upload; Vercel was ssoProtection on, git deploys disabled, node 26.x (patched to null/enabled/22.x/npm ci/next build - verify); SECURITY/audit readbacks incomplete.

## Rules
- Public text: no em dashes, no hiring/recruiter/portfolio/job-posting phrasing, no internal paths, no volunteered AI disclosure. Commit subjects describe product changes.
- About 330-340 (cap 340, prefer >=335). Count before set; re-derive whole; shed demo login/caveat/stack/features-end.
- API hygiene: >=2s between gh/git loops, consolidate calls, no bursts, poll CI <=60s. No CI green claim without gh run success. No pixel-perfection claim.
- Keep public. No secrets. No external runtime asset CDNs.

## Phase A - Presentation (must be complete)

### A1 Inspect and score
- Record score before/after. Current first visual is ~7.5/10: live demo exists, README/screenshots/favicon/LICENSE present, but About/topics/release/branch protection/social preview/chrome/badges/readme polish are incomplete.
- Gap list must be closed with evidence.

### A2 Repo settings and About card
- Set About description to 330-340 chars (count with Python). It must cover: what it is, 4-6 concrete features, stack, honest caveat if needed, no forbidden words. Include procedural/no-runtime-API fact and live expedition nature.
- Set homepage to https://pelagic-living-abyss.vercel.app.
- Add 8-12 strong topics (nextjs, threejs, react-three-fiber, webgl, typescript, 3d, interactive, visualization, creative-coding, vercel; adjust to fit).
- Disable wiki and projects. Keep issues enabled. Enable delete_branch_on_merge. Keep repo public.
- Verify settings by gh api readback.

### A3 README first visual
- Align README to skill skeleton. Badges: Live Demo first, CI badge second (workflow exists), stack/license badges as useful. CI badge links to workflow; claim green only after gh run list shows success.
- Live Demo section must include real URL and an honest status blockquote (static/client-side 3D experience; no backend; screenshots captured from running app; visual judgment limited in this session).
- Keep 3-5 screenshots with working paths. Keep Quick start that runs, scripts, controls, architecture, performance, accessibility/fallback, limitations, license.
- Do not leave placeholders. No internal paths.

### A4 Frontend chrome (required for web UI)
- Implement overlay hover-reveal scrollbars on every scrolling surface. Firefox thin + transparent until hover/focus-within of pane; WebKit transparent thumb until pane hover; hide scrollbar buttons. Do not use html:hover/body:hover. Exclude html/body. Apply globally so every route inherits.
- Add light/dark toggle top-right on every page. Single control in header right cluster. Persist in localStorage. Default dark (matches product). No FOUC: blocking script sets data-theme before paint. Tokens in CSS variables on :root/[data-theme]. Light theme is cool titanium silver + ink (not cream, not stark white). Dark is cool slate. Sun icon in dark mode, moon in light; aria-label states action; hit target >=36px. Set color-scheme.
- Ensure native controls remain usable (no lingering transform/filter/will-change traps on parents of controls). Keep 3D canvas as hero; chrome must not obscure it.

### A5 Social preview and release
- Create dark product social preview 1280x640 <1MB at docs/screenshots/social-preview.png and commit. If GitHub UI upload is possible via authenticated browser session, upload it; otherwise hand over exact manual step. Verify og:image flips to repository-images.githubusercontent.com; if not, report honestly.
- Create v1.0.0 release with detailed product/run/demo notes and live URL. If release exists, skip duplicate.

### A6 Vercel production hygiene
- Verify Vercel project: framework nextjs, node 22.x, install npm ci, build next build, ssoProtection null, gitProviderOptions.createDeployments enabled, production alias READY. Read back after patch.
- Confirm https://pelagic-living-abyss.vercel.app returns 200 on hard refresh and mobile viewport check. Confirm no Vercel auth wall.
- Ensure GitHub homepage matches production alias.

## Phase B (required)
- **B1 Security:** root SECURITY.md honest threat model, client-side only, no fake auth/secrets, dependency/update/reporting path. Run npm audit --omit=dev; record; fix safe issues; do not force majors.
- **B2 CI/tests:** keep ignoreBuildErrors false, strict tsconfig, Vitest green. CI lint/typecheck/test/build Node 22 npm ci; add CI badge; confirm gh run list success. Add .github/dependabot.yml weekly npm+github-actions, group patch/minor, ignore majors, no auto-merge. Enable Dependabot security updates.
- **B3 Protection/hygiene:** main branch protection requires check `verify`, enforce admins, no force push/deletion. Read back. Confirm no junk/secrets; .env/.vercel ignored; meaningful commits.

## Sequence
1) Patch/read back Vercel+GitHub settings. 2) Implement README/chrome/preview/release/dependabot/security/docs in small commits. 3) Run lint/typecheck/test/build/audit. 4) Push, confirm CI green, Vercel READY/200; redeploy if needed. 5) Re-score A/B with evidence.

## Acceptance
- About 330-340, 8-12 topics, homepage, wiki/projects off, delete_branch_on_merge on, branch protection on, v1.0.0 release.
- README Live Demo badge/URL/blockquote, CI badge, screenshots, quick start, honest limitations.
- Overlay scrollbars + light/dark toggle every page, no FOUC, accessible.
- Dependabot, honest SECURITY, audit recorded, CI green, Vercel ssoProtection null/deploys enabled/node 22.x.
- Production alias READY + HTTP 200. No other repos touched.


## Evidence matrix
- GitHub: description length/text, topics, homepage, has_wiki/has_projects/delete_branch_on_merge, branch protection, release URL, security/dependabot settings.
- Vercel: project id, nodeVersion, ssoProtection, gitProviderOptions.createDeployments, install/build/framework, production alias READY, HTTP 200.
- Quality: CI run URL, lint/typecheck/test/build/audit outputs, screenshot paths, social preview path/upload status.

## Report
Provide before/after A/B scores, gap closure table, exact GitHub/Vercel readbacks, commands, commit SHA, CI run, production verification, screenshot/preview paths, and any remaining manual action with exact click path.

## Detailed QA findings and fixes
- **About/topics:** 66 chars now. Write 330-340 chars covering abyssal expedition, station/submersible/drone, vent, bioluminescent/speculative life, field guide, 4 presets, sonar/depth/seed controls, Next.js/React Three Fiber/Three.js/TypeScript, and client-side/no-runtime-API caveat. Count with Python before gh repo edit. Add 10 topics: nextjs, threejs, react-three-fiber, webgl, typescript, 3d-visualization, interactive-art, creative-coding, vercel, zustand (swap if rejected).
- **Repo settings:** wiki/projects off, delete_branch_on_merge on, issues on, public. Verify readback. Enable Dependabot security updates.
- **Branch protection:** main requires CI check `verify`, enforce admins true, force pushes false, deletions false. Read back.
- **Release:** create v1.0.0 with product notes, live URL, run steps. Skip if exists.
- **README:** add Live Demo badge first, CI badge second, license/stack badges. Add honest Live Demo blockquote (client-side 3D, no backend/runtime APIs, screenshots from running app, visual polish limited in this session). Keep quick start, scripts, controls, architecture, performance, accessibility, limitations. No placeholders/forbidden words.
- **Chrome (A6b required):** overlay hover-reveal scrollbars globally. Firefox thin + transparent until pane hover/focus-within; WebKit transparent thumb until pane hover; hide buttons. No html/body hover reveal. Exclude html/body. Add light/dark toggle top-right on every page, localStorage, default dark, no FOUC blocking script, CSS tokens on :root/[data-theme], cool silver/ink light and cool slate dark, sun/moon icons, aria-label action, >=36px target, color-scheme set. No transform/will-change trap on form controls.
- **Social preview:** create docs/screenshots/social-preview.png 1280x640 <1MB dark card. Upload via GitHub Settings > Social preview > Edit > Upload image if authenticated browser available; else exact manual step. Verify og:image becomes repository-images.githubusercontent.com.
- **Vercel:** read back nodeVersion 22.x, ssoProtection null, gitProviderOptions.createDeployments enabled, installCommand npm ci, buildCommand next build, framework nextjs, alias READY. Confirm production 200 hard refresh and mobile viewport.
- **Security/B2:** review SECURITY.md for honest threat model (client-side, no auth/JWT claims, no secrets, dependency updates, reporting). Run npm audit --omit=dev; record result; fix safe issues, document unavoidable dev-toolchain majors.
- **Dependabot:** add .github/dependabot.yml weekly npm + github-actions, group patch/minor, ignore majors, no auto-merge, reasonable PR limit.
- **Tests/CI:** keep Vitest green; keep CI lint/typecheck/test/build Node 22 npm ci. Add CI badge. Confirm gh run list success after push.


## Verification
Run lint/typecheck/test/build/audit. Read back gh repo view, branch protection, gh run list, Vercel project fields, curl -I production. Report before/after scores, settings, SHA, CI run, Vercel state, screenshot paths, and any manual social-preview step.
