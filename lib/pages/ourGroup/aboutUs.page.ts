import { type Locator, type Page} from "playwright"

export class AboutUsPage {
    readonly page: Page
    readonly h1: Locator
    readonly body: Locator

    constructor(page:Page) {
        this.page = page
        this.h1 = page.getByRole('heading').getByText('About Us')
        this.body = page.locator('body')
    }

    async goto(){
        await this.page.goto(process.env.BASE_URL! + 'our-group/about-us/')
    }
}