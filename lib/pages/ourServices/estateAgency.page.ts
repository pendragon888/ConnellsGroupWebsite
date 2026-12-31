import { type Locator, type Page} from "playwright"

export class EstateAgencyPage {
    readonly page: Page
    readonly heading: Locator
    readonly body: Locator

    constructor(page:Page) {
        this.page = page
        this.heading = page.getByRole('heading').getByText('Estate Agency')
        this.body = page.locator('body')
    }

    async goto(){
        await this.page.goto(process.env.BASE_URL! + 'our-services/estate-agency/')
    }
}