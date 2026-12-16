
describe('Testes de Checkout - WebCom', () => {

  const senha = 'Teste@12345';

  function criarConta() {
    const email = `checkout_${Date.now()}@example.com`;

    cy.visit('/');
    cy.get('a[href="/login"]').click();

    cy.get('[data-qa="signup-name"]').type('Usuario Checkout');
    cy.get('[data-qa="signup-email"]').type(email);
    cy.get('[data-qa="signup-button"]').click();

    cy.contains('Enter Account Information', {
      matchCase: false
    }).should('be.visible');

    cy.get('#id_gender1').check();
    cy.get('[data-qa="password"]').type(senha);
    cy.get('#days').select('1');
    cy.get('#months').select('January');
    cy.get('#years').select('2000');

    cy.get('[data-qa="first_name"]').type('Usuario');
    cy.get('[data-qa="last_name"]').type('Checkout');
    cy.get('[data-qa="address"]').type('Rua de Teste, 123');
    cy.get('[data-qa="country"]').select('Canada');
    cy.get('[data-qa="state"]').type('Ontario');
    cy.get('[data-qa="city"]').type('Toronto');
    cy.get('[data-qa="zipcode"]').type('12345');
    cy.get('[data-qa="mobile_number"]').type('1234567890');

    cy.get('[data-qa="create-account"]').click();

    cy.contains('Account Created!', {
      matchCase: false
    }).should('be.visible');

    cy.get('[data-qa="continue-button"]').click();

    cy.contains('Logged in as Usuario Checkout').should('be.visible');
  }

  function adicionarProduto() {
    cy.get('a[href="/products"]').click();

    cy.get('#search_product').type('Blue Top');
    cy.get('#submit_search').click();

    cy.get('.product-image-wrapper')
      .first()
      .find('.add-to-cart')
      .first()
      .click();

    cy.contains('View Cart').click();
  }

  it('CT-013 - Deve acessar o checkout com usuário autenticado', () => {
    criarConta();
    adicionarProduto();

    cy.contains('Proceed To Checkout').click();

    cy.contains('Address Details').should('be.visible');
    cy.contains('Review Your Order').should('be.visible');
    cy.contains('Blue Top').should('be.visible');
  });

  it('CT-014 - Deve apresentar corretamente os endereços de entrega e cobrança', () => {
    criarConta();
    adicionarProduto();

    cy.contains('Proceed To Checkout').click();

    cy.contains('Address Details').should('be.visible');

    cy.get('#address_delivery')
      .should('contain', 'Usuario')
      .and('contain', 'Checkout')
      .and('contain', 'Rua de Teste, 123')
      .and('contain', 'Toronto');

    cy.get('#address_invoice')
      .should('contain', 'Usuario')
      .and('contain', 'Checkout')
      .and('contain', 'Rua de Teste, 123')
      .and('contain', 'Toronto');
  });

});
