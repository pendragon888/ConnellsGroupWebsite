import { test as setup, expect } from '@fixtures/pages.fixture'
import path from 'path'

setup.describe('Smoke test web application', async () => {
    setup('Verify each page can be accessed', async ({ landingPage, aboutUsPage, ourBrandsPage, estateAgencyPage, newsPage, workWithUsPage, searchVacanciesPage, contactUsPage, researchPage, page }) => {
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
        await aboutUsPage.goto()
        await expect(page).toHaveTitle("About Us - Connells Group")
        await expect(aboutUsPage.h1).toBeVisible()
        await ourBrandsPage.goto()
        await expect(page).toHaveTitle("Our Brands - Connells Group")
        await expect(ourBrandsPage.h1).toBeVisible()
        await estateAgencyPage.goto()
        await expect(page).toHaveTitle("Estate Agency - Connells Group")
        await expect(estateAgencyPage.heading).toBeVisible()
        await newsPage.goto()
        await expect(page).toHaveTitle("Latest News - Connells Group")
        await expect(newsPage.h1).toBeVisible()
        await workWithUsPage.goto()
        await expect(page).toHaveTitle("Careers - Connells Group")
        await expect(workWithUsPage.h1).toBeVisible()
        await searchVacanciesPage.goto()
        await expect(page).toHaveTitle("Job search - Connells Group")
        await expect(searchVacanciesPage.heading).toBeVisible()
        await contactUsPage.goto()
        await expect(page).toHaveTitle("Contact Us - Connells Group ")
        await expect(contactUsPage.heading).toBeVisible()
        await researchPage.goto()
        await expect(page).toHaveTitle("Research")
        await expect(researchPage.heading).toBeVisible()
    })
})