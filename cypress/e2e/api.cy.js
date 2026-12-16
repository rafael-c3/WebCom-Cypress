
describe('Testes de API - WebCom', () => {

  // Converte a resposta em objeto, caso ela venha como texto
  function obterDados(response) {
    if (typeof response.body === 'string') {
      return JSON.parse(response.body);
    }

    return response.body;
  }

  it('API-001 - Deve retornar a lista de produtos', () => {
    cy.request({
      method: 'GET',
      url: '/api/productsList'
    }).then((response) => {

      const dados = obterDados(response);

      expect(response.status).to.equal(200);
      expect(dados.responseCode).to.equal(200);

      expect(dados.products).to.be.an('array');
      expect(dados.products.length).to.be.greaterThan(0);

      expect(dados.products[0]).to.have.property('id');
      expect(dados.products[0]).to.have.property('name');
      expect(dados.products[0]).to.have.property('price');

      expect(dados.products[0].name).to.equal('Blue Top');
      expect(dados.products[0].price).to.equal('Rs. 500');

    });
  });

  it('API-002 - Deve pesquisar produtos pela API', () => {
    cy.request({
      method: 'POST',
      url: '/api/searchProduct',
      form: true,
      body: {
        search_product: 'top'
      }
    }).then((response) => {

      const dados = obterDados(response);

      expect(response.status).to.equal(200);
      expect(dados.responseCode).to.equal(200);

      expect(dados.products).to.be.an('array');
      expect(dados.products.length).to.be.greaterThan(0);

      const produtos = dados.products;

      expect(
        produtos.some((produto) =>
          produto.name.toLowerCase().includes('top')
        )
      ).to.equal(true);

    });
  });

});
