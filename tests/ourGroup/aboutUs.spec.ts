import { test, expect } from '@fixtures/pages.fixture'

test.describe("Visit about us page for Connells Group", ()=>{
    test.use({ storageState: 'playwright/.auth/cookies.json'})
    test('Validate About Us page present', async ({ aboutUsPage , page}) => {
        await aboutUsPage.goto()
        await expect(aboutUsPage.h1).toBeVisible()
        await expect(aboutUsPage.body).toContainText('Connells Group is the largest, most successful and most profitable high street estate agency and property services provider in the UK.')
        await expect(aboutUsPage.body).toContainText('Founded in 1936 and with a network of over 1,200 branches nationwide, the Group combines residential sales and lettings expertise with a range of consumer and corporate services including new homes, mortgage services, conveyancing, EPC provision, surveying, corporate lettings, PRS, Build to Rent, asset management, land & planning and auctions.')
   })
})