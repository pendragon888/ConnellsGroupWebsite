import { test, expect } from '@fixtures/pages.fixture'

test.describe("Visit landing page for Connells Group", ()=>{
    test.use({ storageState: 'playwright/.auth/cookies.json'})
    test('Validate Landing page present', async ({ landingPage , page}) => {
        await landingPage.goto()
        await expect(page).toHaveTitle('Connells Group')
        await expect (landingPage.h1).toContainText('The UK\'s leading property services and estate agency group')
        await expect(landingPage.aboutUsLink).toBeVisible()
   })
})