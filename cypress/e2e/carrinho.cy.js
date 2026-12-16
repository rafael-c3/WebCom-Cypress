
describe('Testes de Carrinho - WebCom', () => {

  it('CT-009 - Deve adicionar um produto ao carrinho', () => {
    cy.visit('/');

    cy.get('a[href="/products"]').click();

    cy.contains('Blue Top')
      .parents('.product-image-wrapper')
      .find('.add-to-cart')
      .first()
      .click();

    cy.contains('Added!').should('be.visible');

    cy.contains('View Cart').click();

    cy.contains('Blue Top').should('be.visible');
    cy.get('.cart_quantity').should('contain', '1');
  });

  it('CT-010 - Deve adicionar mais de um produto ao carrinho', () => {
    cy.visit('/');

    cy.get('a[href="/products"]').click();

    // Adiciona o primeiro produto
    cy.get('#search_product').type('Blue Top');
    cy.get('#submit_search').click();

    cy.get('.product-image-wrapper')
      .first()
      .find('.add-to-cart')
      .first()
      .click();

    cy.contains('Continue Shopping').click();

    // Pesquisa o segundo produto
    cy.get('#search_product').clear().type('Men Tshirt');
    cy.get('#submit_search').click();

    // Adiciona o segundo produto
    cy.get('.product-image-wrapper')
      .first()
      .find('.add-to-cart')
      .first()
      .click();

    cy.contains('View Cart').click();

    // Confirma os dois produtos no carrinho
    cy.contains('Blue Top').should('be.visible');
    cy.contains('Men Tshirt').should('be.visible');

    cy.get('.cart_quantity').should('have.length', 2);
  });

});
