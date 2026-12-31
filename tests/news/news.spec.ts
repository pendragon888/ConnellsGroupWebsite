import { test, expect } from '@fixtures/pages.fixture'

test.describe("Visit news page for Connells Group", ()=>{
    test.use({ storageState: 'playwright/.auth/cookies.json'})
    test('Validate News page present', async ({ newsPage }) => {
        await newsPage.goto()
        await expect(newsPage.h1).toBeVisible()
        await expect(newsPage.body).toContainText('from across Connells Group')
        await expect(newsPage.mainImage).toBeVisible()
   })
})