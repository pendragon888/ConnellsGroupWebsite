import { test, expect } from '@fixtures/pages.fixture'

test.describe("Visit search vacancies page for Connells Group", ()=>{
    test.use({ storageState: 'playwright/.auth/cookies.json'})
    test.beforeEach(async ({ searchVacanciesPage }) => {
        await searchVacanciesPage.goto()
    })

    test('Validate Search Vacancies page present', async ({ searchVacanciesPage, isMobile}) => {
        await expect(searchVacanciesPage.heading).toBeVisible()
        await expect(searchVacanciesPage.article).toContainText('See our live jobs available below and use the filters to narrow down your search. If you can\'t find what you\'re looking for, send your CV to careers@connellsgroup.co.uk and we\'ll contact you if anything becomes available.')

        if (isMobile)
        {
            await searchVacanciesPage.filterButton.click()
        }
        await expect(searchVacanciesPage.searchButton).toBeVisible()
   })

    test('Validate Job Search', async ({ searchVacanciesPage, isMobile}) => {
        await expect(searchVacanciesPage.heading).toBeVisible()
        if (isMobile)
        {
            await searchVacanciesPage.filterButton.click()
        }
        await searchVacanciesPage.keywordField.fill('QA Engineer')
        await searchVacanciesPage.searchButton.click()
        await expect(searchVacanciesPage.qaEngineerRole).toBeVisible()
   })
})