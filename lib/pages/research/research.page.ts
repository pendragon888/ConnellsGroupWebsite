import { type Locator, type Page} from "playwright"

export class ResearchPage {
    readonly page: Page
    readonly heading: Locator
    readonly body: Locator

    constructor(page:Page) {
        this.page = page
        this.heading = page.getByText('Research').nth(2)
        this.body = page.locator('body')
    }

    async goto(){
        await this.page.goto(process.env.BASE_URL! + 'research/research/')
    }
}