import { test, expect } from '@fixtures/pages.fixture'

test.describe("Visit estate agency page for Connells Group", ()=>{
    test.use({ storageState: 'playwright/.auth/cookies.json'})
    test('Validate Estate Agency page present', async ({ estateAgencyPage , page}) => {
        await estateAgencyPage.goto()
        await expect(estateAgencyPage.heading).toBeVisible()
        await expect(estateAgencyPage.body).toContainText('Connells Group is the UK\'s largest and most successful estate agency network.')
        await expect(estateAgencyPage.body).toContainText('With more than 1,200 high street branches nationwide, the Group trades under 80+ well-known and trusted local estate agency names.')
   })
})