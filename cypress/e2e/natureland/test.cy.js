/// <reference types="cypress" />



describe('create product', () => {
    beforeEach(() => {
        var email = 'h.khani@nizek.com'
        var pass = 'nizek3021376'
        cy.visit('https://panel.explore.thenature.land/login')
        cy.get('[data-cy="email"]').type(email)
        cy.get('[data-cy="password"]').type(pass)
        cy.get('[data-cy="submit"]').click()
        cy.url().should('include', '/dashboard')
        // cy.get(':nth-child(3) > .nav-link').click()
        // cy.get('[href="/QA/products/new"]').click()
    })





    it('choose product section', () => {
        cy.selectmenu('Catalog','Products')

    })


})