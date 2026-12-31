import { type Locator, type Page} from "playwright"

export class ContactUsPage {
    readonly page: Page
    readonly heading: Locator
    readonly body: Locator
    readonly headOfficeLink: Locator

    constructor(page:Page) {
        this.page = page
        this.heading = page.getByRole('heading').getByText('Contact Us')
        this.body = page.locator('body')
        this.headOfficeLink = page.getByRole('link', { name: 'directions to our head office' })
    }

    async goto(){
        await this.page.goto(process.env.BASE_URL! + 'contact-us/')
    }
}