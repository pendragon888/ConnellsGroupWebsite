import { type Locator, type Page} from "playwright"

export class Error404Page {
    readonly page: Page
    readonly heading: Locator
    readonly article: Locator

    constructor(page:Page) {
        this.page = page
        this.heading = page.getByRole('heading')
        this.article = page.getByRole('article')
    }

    async goto(){
        await this.page.goto(process.env.BASE_URL! + 'invalid')
    }
}