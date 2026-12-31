import { type Locator, type Page} from "playwright"

export class LandingPage {
    readonly page: Page
    readonly h1: Locator
    readonly aboutUsLink: Locator

    constructor(page:Page) {
        this.page = page
        this.h1 = page.locator('h1')
        this.aboutUsLink = page.getByRole('link', { name: 'more about us' })
    }

    async goto(){
        await this.page.goto(process.env.BASE_URL!)
    }
}