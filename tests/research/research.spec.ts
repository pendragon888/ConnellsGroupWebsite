import { test, expect } from '@fixtures/pages.fixture'

test.describe("Visit research page for Connells Group", ()=>{
    test.use({ storageState: 'playwright/.auth/cookies.json'})
    test('Validate Research page present', async ({ researchPage , page}) => {
        await researchPage.goto()
        await expect(researchPage.heading).toBeVisible()
        await expect(researchPage.body).toContainText('With access to live data from the country’s biggest property services group, our analysts track the buying journey from the point at which buyers register at one of our 1,200 estate agency and lettings branches, through to mortgage financing and when the times comes, to moving on. We have a unique view of the market, enabling us to understand what’s happening today, to help inform tomorrow.')
        await expect(researchPage.body).toContainText('We analyse all aspects of the housing market, so whether you are a buyer, investor, a landlord or tenant we can help. With access to up-to-date detailed data, we put the housing market into perspective - at both a national and local level.')
   })
})