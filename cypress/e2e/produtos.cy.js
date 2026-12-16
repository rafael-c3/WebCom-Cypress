
describe('Testes de Produtos - WebCom', () => {

  it('CT-005 - Deve pesquisar um produto existente', () => {
    cy.visit('/');

    cy.get('a[href="/products"]').click();

    cy.get('#search_product').type('Blue Top');
    cy.get('#submit_search').click();

    cy.contains('Searched Products').should('be.visible');
    cy.contains('Blue Top').should('be.visible');
  });

  it('CT-006 - Deve visualizar os detalhes de um produto', () => {
    cy.visit('/');

    cy.get('a[href="/products"]').click();

    cy.get('#search_product').type('Blue Top');
    cy.get('#submit_search').click();

    cy.contains('Blue Top').should('be.visible');

    cy.contains('a', 'View Product').first().click();

    cy.url().should('include', '/product_details/');
    cy.contains('Blue Top').should('be.visible');
    cy.contains('Rs. 500').should('be.visible');
  });

});
