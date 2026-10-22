# ToolNull Live Release Checklist

Use this checklist after code has been committed, pushed, and deployed to production.

The final verification must be performed against the actual production site, not localhost.

Production site:
`https://www.toolnull.com`

## 1. Deployment Verification

- [ ] [External] Confirm the production deployment completed successfully.
- [ ] [External/Test] Confirm `https://www.toolnull.com` loads successfully.
- [ ] [External/Test] Confirm every route changed in the release loads successfully.
- [ ] [External/Test] Confirm the production page reflects the latest deployed changes.

## 2. Live Playwright / Browser Checks

For every route changed in the release:

- [ ] [Test] Open the actual production URL.
- [ ] [Test] Verify the calculator/tool is visible and usable.
- [ ] [Test] Test at least one representative normal calculation or use case.
- [ ] [Test] Test important edge cases affected by the release.
- [ ] [Test] Verify calculated results, displayed formulas, and explanations agree.
- [ ] [Test] Verify accessible input names.
- [ ] [Test] Verify selected tabs/modes expose their state programmatically where applicable.
- [ ] [Test] Verify keyboard interaction for relevant controls.
- [ ] [Test] Check for browser page errors and important console errors.
- [ ] [Test] Verify mobile layout.
- [ ] [Test] Verify desktop layout.
- [ ] [Test] Confirm there is no unexpected horizontal overflow.

## 3. Live SEO & Technical Checks

For every affected route:

- [ ] [External/Test] Verify the live page title.
- [ ] [External/Test] Verify the live meta description.
- [ ] [External/Test] Verify the canonical URL points to the correct `https://www.toolnull.com/...` route.
- [ ] [External/Test] Verify Open Graph title.
- [ ] [External/Test] Verify Open Graph description.
- [ ] [External/Test] Verify Open Graph URL.
- [ ] [External/Test] Verify Open Graph image.
- [ ] [External/Test] Confirm there is no accidental `noindex` directive.
- [ ] [External/Test] Verify the route appears in the live sitemap when appropriate.
- [ ] [External/Test] Verify `robots.txt` does not block the route.
- [ ] [External/Test] Verify important internal links return successful responses.
- [ ] [External] Verify HTTPS and www canonical consistency.

## 4. Live Calculation & Edge-Case Verification

Where applicable:

- [ ] [Test] Test normal values.
- [ ] [Test] Test zero values.
- [ ] [Test] Test negative values where relevant.
- [ ] [Test] Test empty or invalid inputs.
- [ ] [Test] Test large finite values.
- [ ] [Test] Test division-by-zero or undefined cases where relevant.
- [ ] [Test] Test rounding, signs, and units.
- [ ] [Test] Verify capped or constrained values behave consistently.
- [ ] [Test] Verify invalid or overflowing calculations do not display misleading partial results.

## 5. Accessibility Verification

- [ ] [Test] Verify all form inputs expose accessible names.
- [ ] [Test] Verify buttons, tabs, and modes expose selected/pressed state where applicable.
- [ ] [Test] Verify keyboard activation works for relevant controls.
- [ ] [Review] Record anything that still requires a real screen-reader or assistive-technology review.

## 6. Shared Component Regression Checks

If the release changed any shared component:

- [ ] [Test] Identify the major routes that use the changed component.
- [ ] [Test] Re-test representative previously stable tools.
- [ ] [Test] Confirm no calculation regressions.
- [ ] [Test] Confirm no accessibility regressions.
- [ ] [Test] Confirm no mobile/desktop layout regressions.
- [ ] [Test] Confirm no new browser page errors.

At minimum, use Percentage Calculator and Discount Calculator as representative regression routes when relevant.

## 7. External / Human Review Items

Record, but do not falsely mark as passed, checks that require external tools or human judgment:

- [ ] [External] Lighthouse / production performance review.
- [ ] [External] Core Web Vitals / real-user performance data.
- [ ] [External] Site-wide or external duplicate-content checks.
- [ ] [External] Search-query relevance and FAQ demand using Search Console or keyword data.
- [ ] [Review] Human UX review where needed.
- [ ] [Review] Screen-reader review where needed.

## 8. Final Production Status

Before marking the release verified:

- [ ] [Test] All affected production routes load.
- [ ] [Test] Critical calculations/use cases pass.
- [ ] [Test] No blocking browser errors were found.
- [ ] [Test] Metadata/canonical/sitemap/robots checks pass where applicable.
- [ ] [Test] Shared-component regression checks pass where applicable.
- [ ] [Review] Remaining `NEEDS REVIEW` items are explicitly recorded.

## Final Report Format

After completing the live production verification:

- Always provide the entire final report inside **one single fenced code block**.
- Do not split the report across normal prose and multiple code blocks.
- The code block must contain the complete report so it can be copied in one click.
- Use plain text or Markdown inside the code block.
- Include every route tested and all important results.
- Include failures and `NEEDS REVIEW` items; do not hide them for brevity.
- Do not include commentary outside the final report unless explicitly requested.
- Do not modify production code during verification unless explicitly asked.

## Release Scope Rule

- Deep-test every route changed by the release.
- If no shared component or global configuration changed, do not run full-site regression testing.
- If shared components, global CSS, metadata helpers, layout, sitemap logic, or other site-wide code changed, identify affected routes and run representative regression tests.
- Prefer targeted verification over repeatedly testing unrelated stable routes.

Use this structure:

TOOLNULL LIVE RELEASE REPORT

Production URL:
Release status:

1. DEPLOYMENT / LIVE AVAILABILITY

2. ROUTES TESTED

3. CALCULATION / USE-CASE RESULTS

4. EDGE-CASE RESULTS

5. ACCESSIBILITY / KEYBOARD RESULTS

6. MOBILE / DESKTOP RESULTS

7. LIVE SEO / TECHNICAL RESULTS

- Title:
- Meta description:
- Canonical:
- Open Graph:
- Noindex:
- Sitemap:
- Robots:
- Internal links:
- HTTPS / www consistency:

8. SHARED COMPONENT / REGRESSION RESULTS

9. BROWSER / PAGE ERRORS

10. EXTERNAL OR HUMAN CHECKS STILL REQUIRED

11. FAILURES / NEEDS REVIEW

12. FINAL STATUS
