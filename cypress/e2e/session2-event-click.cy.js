/// <reference types="cypress" />


describe('real-event-plugins', () => {
    beforeEach(() => {
        cy.visit("https://play2.automationcamp.ir")
    })
    it('enter event', () => {
        cy.get('[for="fname"]').type("hossein{enter}")
        cy.get('[for="lname"]').type("khani{enter}")
        cy.get('#male').click().should('be.checked')


    })

    it.only('dbclick',()=>{
        cy.contains('Double-click me').dblclick()
        cy.contains('Your Sample Double Click worked!')
    })
})