import { type Locator, type Page} from "playwright"

export class NewsPage {
    readonly page: Page
    readonly h1: Locator
    readonly body: Locator
    readonly mainImage: Locator

    constructor(page:Page) {
        this.page = page
        this.h1 = page.getByRole('heading').getByText('News')
        this.body = page.locator('body')
        this.mainImage = page.locator('.image-el.hero__image')
    }

    async goto(){
        await this.page.goto(process.env.BASE_URL! + 'news/')
    }
}