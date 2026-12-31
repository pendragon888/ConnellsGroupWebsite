import { test as setup, expect } from '@fixtures/pages.fixture'
import path from 'path'

setup.describe('Smoke test web application', async () => {
    setup('Verify each page can be accessed', async ({ landingPage, contactUsPage, page }) => {
        await page.context().addCookies([{
            name: 'CookieScriptConsent',
            value: '{"googleconsentmap":{"ad_storage":"targeting","analytics_storage":"performance","ad_user_data":"targeting","ad_personalization":"targeting","functionality_storage":"functionality","personalization_storage":"functionality","security_storage":"functionality"},"bannershown":1,"action":"reject","consenttime":1761255387,"categories":"[]"}',
            domain: 'www.connellsgroup.co.uk',
            path: '/',
            httpOnly: false,
            secure: true,
            expires: Math.floor(Date.now() / 1000) + 3600
        }]);

        const authFile = path.join(__dirname, '../../playwright/.auth/cookies.json');
        await landingPage.goto()
        await page.context().storageState({ path: authFile });
        await expect(page).toHaveTitle('Connells Group')
        await expect(landingPage.h1).toBeVisible()
        await contactUsPage.goto()
        await expect(page).toHaveTitle("Contact Us - Connells Group ")
        await expect(contactUsPage.heading).toBeVisible()
    })
})