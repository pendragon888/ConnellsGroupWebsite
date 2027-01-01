import { type Locator, type Page} from "playwright"

export class SearchVacanciesPage {
    readonly page: Page
    readonly heading: Locator
    readonly article: Locator
    readonly keywordField: Locator
    readonly searchButton: Locator
    readonly qaEngineerRole: Locator

    //Mobile-specific
    readonly filterButton: Locator

    constructor(page:Page) {
        this.page = page
        this.heading = page.getByRole('heading').getByText('Job Search')
        this.article = page.getByRole('article')
        this.keywordField = page.getByRole('textbox', { name: 'Please enter Keyword' })
        this.searchButton = page.getByRole('link', { name: 'Search', exact: true })
        this.qaEngineerRole = page.getByRole('heading', { name: 'QA Engineer' })

        //Mobile-specific
        this.filterButton = page.getByText('Filter', { exact: true })
    }

    async goto(){
        await this.page.goto(process.env.BASE_URL! + 'careers/job-search/')
    }
}