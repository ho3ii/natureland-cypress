// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

Cypress.Commands.add('selectsbmenu', (menu, submenu) => {
  cy.contains('.menu-item', menu).click()

  cy.contains('.menu-item', menu)
    .find('.sub-menu')
    .should('be.visible')
    .contains(submenu)
    .click()

 cy.url().should('include', `/${submenu.toLowerCase()}`)
})

Cypress.Commands.add('search', (keyword) => {
  cy.get('#pytable_filter input[type="search"]')
    .type(keyword)
    .should('have.value', keyword);
});