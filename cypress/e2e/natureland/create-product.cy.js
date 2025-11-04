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


        cy.get(':nth-child(3) > .nav-link').click()

        cy.get('div[role="menu"], .dropdown-menu')
            .contains('Qatar')
            .click()

    })





    it('choose product section', () => {

        let nameproduct_en = "QA"
        let nameproduct_ar = "تست"
        let description_en = "test"
        let description_ar = "تست"
        let howtouse_en = "test"
        let howtouse_ar = "تست"
        let recipe_en = 'test'
        let recipe_ar = "تست"

        cy.selectsbmenu('Catalog', 'Products')

        cy.get('[data-cy="products/new"]').click()
        cy.url().should('include', '/new')

        cy.get('[name="name_en"]').type(nameproduct_en)
        cy.get('[name="name_ar"]').type(nameproduct_ar)

        cy.get('[name="description_en"]').type(description_en)
        cy.get('[name="description_ar"]').type(description_ar)

        cy.get('[name="howtouse_en"]').type(howtouse_en)
        cy.get('[name="howtouse_ar"]').type(howtouse_ar)


        cy.get('[name="recipe_en"]').type(recipe_en)
        cy.get('[name="recipe_ar"]').type(recipe_ar)


        cy.get('#select2-brand_id-container').click()
        cy.get('.select2-dropdown').should('be.visible')
        cy.get('.select2-results__option').contains('Cheetos').click()
        cy.get('#select2-brand_id-container').should('contain', 'Cheetos')

        // cy.get('[data-select2-id="4"]').click()
        // cy.get('[data-select2-id="4"]').should('be.visible')
        // cy.get('.select2-results__options').contains('Fruits & Vegetables > Fruits').click()

        cy.get(':nth-child(4) > .select2 > .selection > .select2-selection > .select2-selection__rendered').click()
        cy.get(':nth-child(4) > .select2 > .selection > .select2-selection > .select2-selection__rendered').should('be.visible')
        cy.get('#select2-tags-results').contains('Fresh').click()
        cy.get('[data-select2-id= "12"]').should('contain', 'Fresh')


        cy.get('[name="upc"]').click().type("147852369")
        // cy.get('[name="UPC"]').should('have.class', '')

        cy.get('[name="sku[0][name_en]"]').type("test sku")
        cy.get('[name="sku[0][name_ar]"]').type("تست اسکیو")

        cy.get('[name="sku[0][item_number]"]').type('10')

        cy.get('[name="sku[0][limit]"]').clear().type("10")

        cy.get('[name="sku[0][price]"]').type("100")

        cy.get('[name="sku[0][width]"]').type("10")

        cy.get('[name="sku[0][height]"]').type("10")

        cy.get('[name="sku[0][length]"]').type('10')

        cy.get('[name="sku[0][weight]"]').type("100")

        cy.get('[name="sku[0][ingredient_en]"]').type('test')
        cy.get('[name="sku[0][ingredient_ar]"]').type('تست')


        cy.get('[name="sku[0][allergicnote_en]"]').type('test')
        cy.get('[name="sku[0][allergicnote_ar]"]').type('تست')

        cy.get('.slim-file-hopper').attachFile('QA.png')


        cy.get('.add-buttons > .btn-success')
            .contains('save')
    });


})