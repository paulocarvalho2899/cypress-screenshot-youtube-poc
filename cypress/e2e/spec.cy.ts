describe('template spec', () => {
    it('Aceita consentimento e acessa canal', () => {
        cy.visit('https://www.youtube.com/@ThePrimeagen')

        // Se aparecer a tela de consentimento (ainda em consent.youtube.com)
        cy.get("button[aria-label='Aceitar tudo']", { timeout: 10000 })
            .click({ force: true, multiple: true })

        // Aguarda a navegação para www.youtube.com
        cy.location('hostname', { timeout: 20000 })
            .should('eq', 'www.youtube.com')

        // Agora já está em www.youtube.com → precisa usar cy.origin
        cy.origin('https://www.youtube.com', () => {
            cy.get("ytd-channel-name", { timeout: 10000 }).should("exist")
            cy.screenshot()
        })
        cy.end()
    })
})