import Login from "../login/login";

const loginPage = new Login()

export default class HomePage {
    
    // ##### Home page objects #####

    // Main page

    mainHomePage() {
        return cy.get('#root');
    }

    navBarHomePage() {
        return this.mainHomePage().find('nav');
    }

    // Image

    imgHomePageLogo() {
        return this.navBarHomePage().find('img');
    }

    // Label

    lblHomePageTitle() {
        return this.mainHomePage().find('h1');
    }

    lblHomePageText(text) {
        return this.mainHomePage().contains(text);
    }

    // Input field

    inputHomePageNamePesquisarProduto() {
        return cy.get('[data-testid="pesquisar"]');
    }


    // Button

    btnHomePageNavBarHome() {
        return cy.get('[data-testid="home"]');
    }

    btnHomePageNavBarListarCompras() {
        return cy.get('[data-testid="lista-de-compras"]');
    }

    btnHomePageNavBarCarrinho() {
        return cy.get('[data-testid="carrinho"]');
    }

    btnHomePageNavBarCadastrarUsuarios() {
        return cy.get('[data-testid="cadastrar-usuarios"]');
    }

    btnHomePageNavBarListarUsuarios() {
        return cy.get('[data-testid="listar-usuarios"]');
    }

    btnHomePageNavBarCadastrarProdutos() {
        return cy.get('[data-testid="cadastrar-produtos"]');
    }

    btnHomePageNavBarListarProdutos() {
        return cy.get('[data-testid="listar-produtos"]');
    }

    btnHomePageNavBarRelatorios() {
        return cy.get('[data-testid="link-relatorios"]');
    }

    btnHomePageNavBarLogout() {
        return cy.get('[data-testid="logout"]');
    }

    btnHomePagePesquisarProduto() {
        return cy.get('[data-testid="botaoPesquisar"]');
    }

    btnHomePageLinkCarrinho() {
        return cy.get('[data-testid="shopping-cart-button"]');
    }

    btnHomePageCadastrarUsuarios() {
        return cy.get('[data-testid="cadastrarUsuarios"]');
    }

    btnHomePageListarUsuarios() {
        return cy.get('[data-testid="listarUsuarios"]');
    }

    btnHomePageCadastrarProdutos() {
        return cy.get('[data-testid="cadastrarProdutos"]');
    }

    btnHomePageListarProdutos() {
        return cy.get('[data-testid="listarProdutos"]');
    }

    btnHomePageRelatorios() {
        return cy.get('[data-testid="relatorios"]');
    }
   

    // Elements by page

    cardHomePageNotAdmin() {
        this.imgHomePageLogo();
        this.btnHomePageNavBarHome();
        this.btnHomePageNavBarListarCompras();
        this.btnHomePageNavBarCarrinho();
        this.btnHomePageNavBarLogout();
        this.lblHomePageText('Serverest Store');
        this.btnHomePageLinkCarrinho();
        this.inputHomePageNamePesquisarProduto();
        this.inputHomePageNamePesquisarProduto().should('have.attr', 'placeholder', 'Pesquisar Produtos');
        this.btnHomePagePesquisarProduto();
    }

    cardHomePageAdmin(userName) {
        this.imgHomePageLogo();
        this.btnHomePageNavBarHome();
        this.btnHomePageNavBarCadastrarUsuarios();
        this.btnHomePageNavBarListarUsuarios();
        this.btnHomePageNavBarCadastrarProdutos();
        this.btnHomePageNavBarListarProdutos();
        this.btnHomePageNavBarRelatorios();
        this.btnHomePageNavBarLogout();
        this.lblHomePageText('Bem Vindo');
        this.lblHomePageText(userName);
        this.lblHomePageText('Este é seu sistema para administrar seu ecommerce.');
        this.lblHomePageText('Cadastrar Usuários');
        this.lblHomePageText('Funcionalidade de cadastro de usuários para ter acesso ao ecommerce.');
        this.btnHomePageCadastrarUsuarios();
        this.lblHomePageText('Listar Usuários');
        this.lblHomePageText('Funcionalidade de listagem de usuários que estão cadastrados.');
        this.btnHomePageListarProdutos();
        this.lblHomePageText('Cadastrar Produtos');
        this.lblHomePageText('Funcionalidade de cadastro de produtos para ser utilizado no ecommerce.');
        this.btnHomePageCadastrarProdutos();
        this.lblHomePageText('Listar Produtos');
        this.lblHomePageText('Funcionalidade de listagem de produtos que estão cadastrados.');
        this.btnHomePageListarProdutos();
        this.lblHomePageText('Relatórios');
        this.lblHomePageText('Funcionalidade de relatórios gerais do sistema de ecommerce.');
        this.btnHomePageRelatorios();
    }

    // Actions

    clickOnHomePageNavBarListarCompras() {
        this.btnHomePageNavBarListarCompras().should('be.visible').click({ force: true}).then(() => {
            // Validate the loaded page.
        })
    }

    clickOnHomePageNavBarCarrinho() {
        this.btnHomePageNavBarCarrinho().should('be.visible').click({ force: true}).then(() => {
            // Validate the loaded page.
        })
    }

    clickOnHomePageNavBarCadastrarUsuarios() {
        this.btnHomePageNavBarCadastrarUsuarios().should('be.visible').click({ force: true}).then(() => {
            // Validate the loaded page.
        })
    }

    clickOnHomePageNavBarListarUsuarios() {
        this.btnHomePageNavBarListarUsuarios().should('be.visible').click({ force: true}).then(() => {
            // Validate the loaded page.
        })
    }

    clickOnHomePageNavBarCadastrarProdutos() {
        this.btnHomePageNavBarCadastrarProdutos().should('be.visible').click({ force: true}).then(() => {
            // Validate the loaded page.
        })
    }

    clickOnHomePageNavBarListarProdutos() {
        this.btnHomePageNavBarListarProdutos().should('be.visible').click({ force: true}).then(() => {
            // Validate the loaded page.
        })
    }

    clickOnHomePageNavBarRelatorios() {
        this.btnHomePageNavBarRelatorios().should('be.visible').click({ force: true}).then(() => {
            // Validate the loaded page.
        })
    }

    clickOnHomePageNavBarLogout() {
        this.btnHomePageNavBarLogout().should('be.visible').click({ force: true}).then(() => {
            loginPage.cardLoginPage()
        })
    }


}