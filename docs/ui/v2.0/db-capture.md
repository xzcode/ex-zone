# EX DB website capture
Captured 2026-12-03 using an isolated git archive of public xzcode/ex-db commit
f98cbba4d5c3fb7c53fd6d33f2d5fd81e6431c5c. The product renderer and test bridge
are unchanged. The screenshot is from the real renderer running with its
existing synthetic test fixture, not a live database session. The test fixture
uses reserved example.test addresses; no customer data or credentials are included.

Reproduction: prepare a clean checkout at the pinned commit, install the project's
locked dependencies, run npm run icons, then append the following test to
tests/ui.spec.ts (which already defines the helper functions). Use a Playwright
viewport of 1440×800, locale zh-CN for the original test steps, and an isolated
loopback Vite server. Switch to English and dark appearance via the app's real UI
before capturing.

    test('EX Zone website public-source capture',async({page})=>{
      await connect(page,'MySQL Local')
      await openUsers(page)
      await page.getByRole('button',{name:'SQL 编辑器',exact:true}).click()
      await replaceEditor(page,'.query-editor .monaco-editor','SELECT * FROM users;')
      await page.getByRole('button',{name:/运行选中/}).click()
      await expect.poll(()=>page.evaluate(()=> (window as any).__dbexCalls.some((c:any)=>c.action==='mysql.query'))).toBe(true)
      await chooseLanguage(page,'语言','en','en')
      await page.locator('.preferences-button').click()
      const prefs=page.locator('.preferences-dialog')
      await prefs.locator('[data-preference="theme"]').selectOption('dark')
      await prefs.locator('[data-action="save-preferences"]').click()
      await expect(prefs).toHaveCount(0)
      await expect(page.locator('html')).toHaveAttribute('data-theme','dark')
      await page.screenshot({path:'db-public-reference-capture.png'})
    })

Observed: one test passed. Original application brand/labels are historical;
this screenshot is intentionally not presented as a current-release guarantee.
SHA-256: dcbb8d9734e5933bbfea3ee86031d72a93531ddf8f51228fc19bd57c93880a44.
