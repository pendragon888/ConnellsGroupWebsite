import { test, expect } from "@fixtures/pages.fixture";

test.describe('API smoke testing', async () => {
    test.describe.configure({ retries:1 })
    test('GET landingPage', async ({ request }) => {
        const response = await request.get(process.env.API_BASE_URL!, {
        })

        expect(response.status()).toBe(200)
        const body = await response.body()
        expect(body).toBeTruthy()
    })

    test('GET aboutUsPage', async ({ request }) => {
        const response = await request.get(process.env.API_BASE_URL! + 'our-group/about-us/', {
        })

        expect(response.status()).toBe(200)
        const body = await response.body()
        expect(body).toBeTruthy()
    })

    test('GET ourBrandsPage', async ({ request }) => {
        const response = await request.get(process.env.API_BASE_URL! + 'our-group/our-brands/', {
        })

        expect(response.status()).toBe(200)
        const body = await response.body()
        expect(body).toBeTruthy()
    })

    test('GET estateAgencyPage', async ({ request }) => {
        const response = await request.get(process.env.API_BASE_URL! + 'our-services/estate-agency/', {
        })

        expect(response.status()).toBe(200)
        const body = await response.body()
        expect(body).toBeTruthy()
    })

    test('GET mortgageServicesPage', async ({ request }) => {
        const response = await request.get(process.env.API_BASE_URL! + 'our-services/mortgage-services/', {
        })

        expect(response.status()).toBe(200)
        const body = await response.body()
        expect(body).toBeTruthy()
    })

    test('GET newsPage', async ({ request }) => {
        const response = await request.get(process.env.API_BASE_URL! + 'news/', {
        })

        expect(response.status()).toBe(200)
        const body = await response.body()
        expect(body).toBeTruthy()
    })

    test('GET careersPage', async ({ request }) => {
        const response = await request.get(process.env.API_BASE_URL! + 'careers/work-with-us/', {
        })

        expect(response.status()).toBe(200)
        const body = await response.body()
        expect(body).toBeTruthy()
    })

    test('GET searchVacanciesPage', async ({ request }) => {
        const response = await request.get(process.env.API_BASE_URL! + 'careers/job-search/', {
        })

        expect(response.status()).toBe(200)
        const body = await response.body()
        expect(body).toBeTruthy()
    })

    test('GET contactUsPage', async ({ request }) => {
        const response = await request.get(process.env.API_BASE_URL! + 'contact-us', {
        })

        expect(response.status()).toBe(200)
        const body = await response.body()
        expect(body).toBeTruthy()
    })

    test('GET researchPage', async ({ request }) => {
        const response = await request.get(process.env.API_BASE_URL! + 'research/research/', {
        })

        expect(response.status()).toBe(200)
        const body = await response.body()
        expect(body).toBeTruthy()
    })

    test('GET error404Page', async ({ request }) => {
        const response = await request.get(process.env.API_BASE_URL! + 'invalid', {
        })

        expect(response.status()).toBe(404)
        const body = await response.body()
        expect(body).toBeTruthy()
    })
})