/// <reference types="cypress" />

import { ProductData } from "../../fixtures/product-data";

describe('Create Product', () => {


    beforeEach(() => {
        cy.visit('https://panel.explore.thenature.land/login');
        cy.get('[data-cy="email"]').type(ProductData.email);
        cy.get('[data-cy="password"]').type(ProductData.pass);
        cy.get('[data-cy="submit"]').click();
        cy.url().should('include', '/dashboard');


        cy.get(':nth-child(3) > .nav-link').click()

        cy.get('div[role="menu"], .dropdown-menu')
            .contains('Qatar')
            .click()
    })

    it('should create a new product successfully', () => {

        cy.selectsbmenu('Catalog', 'Products');
        cy.get('[data-cy="products/new"]').click();
        cy.url().should('include', '/new');

        cy.get('[name="name_en"]').type(ProductData.nameproduct_en)
        cy.get('[name="name_ar"]').type(ProductData.nameproduct_ar)

        cy.get('[name="description_en"]').type(ProductData.description_en)
        cy.get('[name="description_ar"]').type(ProductData.description_ar)

        cy.get('[name="howtouse_en"]').type(ProductData.howtouse_en)
        cy.get('[name="howtouse_ar"]').type(ProductData.howtouse_ar)


        cy.get('[name="recipe_en"]').type(ProductData.recipe_en)
        cy.get('[name="recipe_ar"]').type(ProductData.recipe_ar)

        cy.get('#select2-brand_id-container').click()
        cy.get('.select2-dropdown').contains(ProductData.brand).click()
        cy.get('#select2-brand_id-container').should('contain', ProductData.brand)

        // select SubCategory

        cy.get(':nth-child(4) > .select2 > .selection > .select2-selection > .select2-selection__rendered').click()
        cy.get(':nth-child(4) > .select2 > .selection > .select2-selection > .select2-selection__rendered').should('be.visible')
        cy.get('#select2-tags-results').contains(ProductData.tag).click()
        cy.get('[data-select2-id= "12"]').should('contain', ProductData.tag)

        cy.get('[name="upc"]').click().type(ProductData.upc)


        ProductData.sku.forEach((sku) => {
            Object.keys(sku).forEach(key => {
                cy.get(`[name="sku[0][${key}]"]`).clear().type(sku[key]).should('have.value', sku[key]);
            });
        });

        cy.get('[data-cy="product-image"]').attachFile(ProductData.Image);


        cy.get('[data-cy="save-product"]').click();




    });


    it('should find the created product in the product list', () => {

        cy.selectsbmenu('Catalog', 'Products');
        cy.url().should('include', '/product');
        cy.contains(ProductData.nameproduct_en).should('be.visible');


    })


    it('Enable or Disable Sku', () => {

        cy.selectsbmenu('Catalog', 'SKUs');
        cy.contains('td', ProductData.sku[0].name_en)
            .parent('tr')
            .find('a.btn.btn-primary')
            .click();

        cy.get('.badge').invoke('text').then((skustatus) => {

            if (skustatus === 'Disabled') {
                cy.get('[data-cy="entity-enable-toggle"]').click()
                cy.get('.badge').should('contain.text', 'Enabled');
            }
            else if (skustatus === 'EnabledNo') {
                cy.contains('[data-cy="entity-enable-toggle"]').click();
                cy.get('.badge').should('contain.text', 'Disabled');
            }
            else {
                cy.log('Unexpected product status: ' + skustatus);
            }

        })


    })

    it.only('Enable or Disable product', () => {
        cy.selectsbmenu('Catalog', 'Products');
        cy.url().should('include', '/product');

        cy.search("QAA")
        // cy.contains('td', ProductData.nameproduct_en)
        //     .parent('tr')
        //     .find('a.btn.btn-primary')
        //     .click();

        // cy.get('.badge').invoke('text').then((status) => {
        //     if (status === 'DisabledNo') {
        //         cy.contains('[data-cy="entity-enable-toggle"]', 'Enable').click();
        //         cy.get('.badge').should('contain.text', 'Enabled');
        //     }
        //     else if (status === 'EnabledNo') {
        //         cy.contains('[data-cy="entity-enable-toggle"]', 'Disable').click();
        //         cy.get('.badge').should('contain.text', 'Disabled');
        //     }
        //     else {
        //         cy.log('Unexpected product status: ' + status);
        //     }
        // });
    })
})