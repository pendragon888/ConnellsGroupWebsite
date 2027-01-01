import { type Locator, type Page} from "playwright"

export class WorkWithUsPage {
    readonly page: Page
    readonly h1: Locator
    readonly body: Locator
    readonly keywordField: Locator
    readonly findJobsButton: Locator

    constructor(page:Page) {
        this.page = page
        this.h1 = page.locator('h1').getByText('Careers')
        this.body = page.locator('body')
        this.keywordField = page.getByRole('textbox', { name: 'Please enter Keyword' })
        this.findJobsButton = page.getByRole('button', { name: 'Find Jobs' })
    }

    async goto(){
        await this.page.goto(process.env.BASE_URL! + 'careers/work-with-us/')
    }
}