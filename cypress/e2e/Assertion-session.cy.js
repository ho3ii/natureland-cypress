/// <reference types="cypress" />


describe('assertion', () => {
    beforeEach(() => {
        cy.visit('https://play1.automationcamp.ir/forms.html')
    })

    it('with contains', () => {
        cy.get('[name="python"]').click()
        cy.contains('PYTHON')
        cy.get('[name="python"]').click()
        cy.get('[name="javascript"]').click()
        cy.contains('JAVASCRIPT')
    });

     it('with should', () => {
        cy.get('[name="python"]').click()
        cy.get('#check_validate').should('have.text','PYTHON')
        cy.get('[name="python"]').click()
        cy.get('[name="javascript"]').click()
        cy.get('#check_validate').should('have.text','JAVASCRIPT')

    });

     it('with invoke', () => {
        cy.get('[name="python"]').click()
        cy.get('#check_validate').invoke('text').should('eq','PYTHON')
        cy.get('[name="python"]').click()
        cy.get('[name="javascript"]').click()
        cy.get('#check_validate').invoke('text').should('eq','JAVASCRIPT')


    });


    it.only('submit form', () => {
        cy.get('.needs-validation > .btn').click()
        cy.get('.card-body form.needs-validation').invoke('attr','class').should('include','was-validated')
    });

})