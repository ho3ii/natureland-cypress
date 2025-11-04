/// <reference types="cypress" />



describe('enter firstname an last name and select gender', () => {

    beforeEach(() => {
        cy.visit("https://play2.automationcamp.ir")

    })
    it("write firstname and lastname and select gender male", function () {
        cy.get("[name='fname']").type("hossein")
        cy.get("[name='lname']").type("khani")
        cy.get("#male").click()



    })

    it("write firstname and lastname and select gender female", () => {
        cy.get("[name='fname']").type("hossein")
        cy.get("[name='lname']").type("khani")
        cy.get("#female").click()


    })

    it("write firstname and lastname and select gender other", () => {
        cy.get("[name='fname']").type("hossein")
        cy.get("[name='lname']").type("khani")
        cy.get("#other").click()


    })

    // it("write firstname and lastname and select gender male (v2)", function () {
    //     var fname = cy.get("[name='fname']").type("hossein")
    //     fname.should('have.value', 'hossein')
    //     var lname = cy.get("[name='lname']").type("khani")
    //     fname.should('have.value', 'khani')
    //      cy.get('[name="option"]').select()


    // })

    // it("write firstname and lastname and select gender female", () => {
    //     cy.visit("https://play2.automationcamp.ir")
    //     cy.get("[name='fname']").type("hossein")
    //     cy.get("[name='lname']").type("khani")
    //     cy.get("#female").click()


    // })

    // it("write firstname and lastname and select gender other", () => {
    //     cy.visit("https://play2.automationcamp.ir")
    //     cy.get("[name='fname']").type("hossein")
    //     cy.get("[name='lname']").type("khani")
    //     cy.get("#other").click()


    // })


})






