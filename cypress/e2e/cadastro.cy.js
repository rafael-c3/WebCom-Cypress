
describe('Testes de Cadastro - WebCom', () => {

  const senha = 'Teste@12345';

  function gerarEmail() {
    return `webcom_${Date.now()}@example.com`;
  }

  function preencherCadastro(email) {
    cy.get('[data-qa="signup-name"]').type('Usuario Teste');
    cy.get('[data-qa="signup-email"]').type(email);
    cy.get('[data-qa="signup-button"]').click();

    cy.contains('Enter Account Information', { matchCase: false })
      .should('be.visible');

    cy.get('#id_gender1').check();
    cy.get('[data-qa="password"]').type(senha);

    cy.get('#days').select('1');
    cy.get('#months').select('January');
    cy.get('#years').select('2000');

    cy.get('[data-qa="first_name"]').type('Usuario');
    cy.get('[data-qa="last_name"]').type('Teste');
    cy.get('[data-qa="address"]').type('Rua de Teste, 123');
    cy.get('[data-qa="country"]').select('Canada');
    cy.get('[data-qa="state"]').type('Ontario');
    cy.get('[data-qa="city"]').type('Toronto');
    cy.get('[data-qa="zipcode"]').type('12345');
    cy.get('[data-qa="mobile_number"]').type('1234567890');

    cy.get('[data-qa="create-account"]').click();
  }

  it('CT-001 - Deve cadastrar um novo usuário', () => {

    const email = gerarEmail();

    cy.visit('/');

    cy.get('a[href="/login"]').click();

    preencherCadastro(email);

    cy.contains('Account Created!', { matchCase: false })
      .should('be.visible');

    cy.get('[data-qa="continue-button"]').click();

    cy.contains('Logged in as Usuario Teste')
      .should('be.visible');

    // Limpeza: excluir a conta criada pelo teste
    cy.contains('Delete Account').click();

    cy.contains('Account Deleted!', { matchCase: false })
      .should('be.visible');
  });

  it('CT-002 - Deve impedir cadastro com e-mail já registrado', () => {

    const email = gerarEmail();

    cy.visit('/');

    // Primeiro, cria uma conta para utilizar o e-mail
    cy.get('a[href="/login"]').click();

    preencherCadastro(email);

    cy.contains('Account Created!', { matchCase: false })
      .should('be.visible');

    cy.get('[data-qa="continue-button"]').click();

    // Sai da conta
    cy.contains('Logout').click();

    // Tenta cadastrar novamente usando o mesmo e-mail
    cy.get('a[href="/login"]').click();

    cy.get('[data-qa="signup-name"]').type('Outro Usuario');
    cy.get('[data-qa="signup-email"]').type(email);
    cy.get('[data-qa="signup-button"]').click();

    cy.contains('Email Address already exist!')
      .should('be.visible');

    // Entra na conta original para fazer a limpeza
    cy.get('[data-qa="login-email"]').type(email);
    cy.get('[data-qa="login-password"]').type(senha);
    cy.get('[data-qa="login-button"]').click();

    cy.contains('Logged in as Usuario Teste')
      .should('be.visible');

    cy.contains('Delete Account').click();

    cy.contains('Account Deleted!', { matchCase: false })
      .should('be.visible');
  });

});
