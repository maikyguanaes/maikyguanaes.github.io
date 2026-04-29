// https://docs.cypress.io/api/introduction/api.html

describe('Home', () => {
  it('visits the app root url', () => {
    cy.visit('/')
    cy.get('[data-testid="hero-heading"]').should('contain', 'Maiky')
    cy.get('[data-testid="link-linkedin"]').should('have.attr', 'href').and('include', 'linkedin.com/in/maikyguanaes')
    cy.get('[data-testid="link-github"]').should('have.attr', 'href').and('include', 'github.com/maikyguanaes')
    cy.get('[data-testid="link-instagram"]').should('have.attr', 'href').and('include', 'instagram.com/maiky.dev')
  })
})
