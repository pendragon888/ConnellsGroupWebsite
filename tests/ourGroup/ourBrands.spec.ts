import { test, expect } from '@fixtures/pages.fixture'

test.describe("Visit our brands page for Connells Group", ()=>{
    test.use({ storageState: 'playwright/.auth/cookies.json'})
    test('Validate Our Brands page present', async ({ ourBrandsPage , page}) => {
        await ourBrandsPage.goto()
        await expect(ourBrandsPage.h1).toBeVisible()
        await expect(ourBrandsPage.h1).toContainText('Our Brands')
        await expect(ourBrandsPage.body).toContainText('Connells Group is the largest and most successful estate agency network in the UK with over 80 local estate agency brands and a number of supporting subsidiaries adding to the diversity and strength of our business.')
   })
})