import { test, expect } from '@fixtures/pages.fixture'

test.describe("Visit Error 404 page for Connells Group", ()=>{
    test.use({ storageState: 'playwright/.auth/cookies.json'})
    test('Validate Error 404 page present', async ({ error404Page, page }) => {
        await error404Page.goto()
        await expect(page).toHaveTitle('Page Not Found | Connells Group')
        await expect(error404Page.heading).toBeVisible()
        await expect(error404Page.heading).toContainText('Page Not Found')
        await expect(error404Page.article).toContainText('The page you are trying to visit could not be found...')
    })
})