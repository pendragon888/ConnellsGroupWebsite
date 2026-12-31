import { test, expect } from '@fixtures/pages.fixture'

test.describe("Visit contact us page for Connells Group", ()=>{
    test.use({ storageState: 'playwright/.auth/cookies.json'})
    test('Validate Contact Us page present', async ({ contactUsPage , page}) => {
        await contactUsPage.goto()
        await expect(page).toHaveTitle('Contact Us - Connells Group ')
        await expect(contactUsPage.heading).toBeVisible()
        await expect(contactUsPage.body).toContainText('To contact a specific business division or subsidiary company of Connells Group, visit Our Brands page.')
        await expect(contactUsPage.headOfficeLink).toBeVisible()
   })
})