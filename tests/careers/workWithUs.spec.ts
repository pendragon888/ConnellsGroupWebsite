import { test, expect } from '@fixtures/pages.fixture'

test.describe("Visit work with us page for Connells Group", ()=>{
    test.use({ storageState: 'playwright/.auth/cookies.json'})
    test.beforeEach(async ({ workWithUsPage }) => {
        await workWithUsPage.goto()
    })

    test('Validate Work With Us page present', async ({ workWithUsPage }) => {
        await expect(workWithUsPage.h1).toBeVisible()
        await expect(workWithUsPage.body).toContainText('Our people are the driving force behind our success. The dedication and hard work of our colleagues across the business is integral to everything we achieve. We are constantly seeking passionate and talented individuals to join our teams, whether at one of our branches nationwide or in our head office support functions.')
        await expect(workWithUsPage.keywordField).toBeVisible()
    })

    test('Validate Find Jobs', async ({ workWithUsPage, searchVacanciesPage, page}) => {
        await expect(workWithUsPage.keywordField).toBeVisible()
        await workWithUsPage.keywordField.fill('QA Engineer')
        await workWithUsPage.findJobsButton.click()
        await expect(searchVacanciesPage.heading).toBeVisible()
        await expect(page.getByText('We currently have 1 vacancies')).toBeVisible()
    })
})