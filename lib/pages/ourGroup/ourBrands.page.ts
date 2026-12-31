import { type Locator, type Page} from "playwright"

export class OurBrandsPage {
    readonly page: Page
    readonly h1: Locator
    readonly body: Locator

    constructor(page:Page) {
        this.page = page
        this.h1 = page.locator('h1').getByText('Our Brands')
        this.body = page.locator('body')
    }

    async goto(){
        await this.page.goto(process.env.BASE_URL! + 'our-group/our-brands/')
    }
}