import { LandingPage } from "@pages/landing/landing.page"
import { AboutUsPage } from "@pages/ourGroup/aboutUs.page"
import { OurBrandsPage } from "@pages/ourGroup/ourBrands.page"
import { EstateAgencyPage } from "@pages/ourServices/estateAgency.page"
import { NewsPage } from "@pages/news/news.page"
import { WorkWithUsPage } from "@pages/careers/workWithUs.page"
import { SearchVacanciesPage } from "@pages/careers/searchVacancies.page"
import { ContactUsPage } from "@pages/contactUs/contactUs.page"
import { ResearchPage } from "@pages/research/research.page"
import { Error404Page } from "@pages/landing/error404.page"
import { test as baseTest } from "@playwright/test"

type MyPages = {
    landingPage: LandingPage

    //Our Group
    aboutUsPage: AboutUsPage
    ourBrandsPage: OurBrandsPage

    //Our Services
    estateAgencyPage: EstateAgencyPage

    newsPage: NewsPage

    //Careers
    workWithUsPage: WorkWithUsPage
    searchVacanciesPage: SearchVacanciesPage

    contactUsPage: ContactUsPage
    researchPage: ResearchPage
    error404Page: Error404Page

}

export const test = baseTest.extend<MyPages>({
    landingPage: async ({ page }, use) => {
        await use(new LandingPage(page))
    },

    //Our Group
    aboutUsPage: async ({ page }, use) => {
        await use(new AboutUsPage(page))
    },
    ourBrandsPage: async ({ page }, use) => {
        await use(new OurBrandsPage(page))
    },

    //Our Services
    estateAgencyPage: async ({ page }, use) => {
        await use(new EstateAgencyPage(page))
    },

    newsPage: async ({ page }, use) => {
        await use(new NewsPage(page))
    },

    //Careers
    workWithUsPage: async ({ page }, use) => {
        await use(new WorkWithUsPage(page))
    },
    searchVacanciesPage: async ({ page }, use) => {
        await use(new SearchVacanciesPage(page))
    },

    contactUsPage: async ({ page }, use) => {
        await use(new ContactUsPage(page))
    },
    researchPage: async ({ page }, use) => {
        await use(new ResearchPage(page))
    },
    error404Page: async ({ page }, use) => {
        await use(new Error404Page(page))
    },
})

export { expect } from "@playwright/test"