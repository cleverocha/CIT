import Login from "../login/login";

const loginPage = new Login()

export default class HomePage {
    
    // ##### Home page objects #####

    // Main page

    mainHomePage() {
        return cy.get('#root');
    }

    navBarHomePage() {
        return this.mainHomePage().find('#navbarTogglerDemo01');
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

    btnHomePageNavBarListaCompras() {
        return cy.get('[data-testid="lista-de-compras"]');
    }

    btnHomePageNavBarCarrinho() {
        return cy.get('[data-testid="carrinho"]');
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
   

    // Elements by page

    cardHomePageNotAdmin() {
        this.imgHomePageLogo();
        this.btnHomePageNavBarHome();
        this.btnHomePageNavBarListaCompras();
        this.btnHomePageNavBarCarrinho();
        this.btnHomePageNavBarLogout();
        this.lblHomePageText('Serverest Store');
        this.btnHomePageLinkCarrinho();
        this.inputHomePageNamePesquisarProduto();
        this.inputHomePageNamePesquisarProduto().should('have.attr', 'placeholder', 'Pesquisar Produtos');
        this.btnHomePagePesquisarProduto();
    }

    // Actions

    clickOnHomePageLogout() {
        this.btnHomePageNavBarLogout().should('be.visible').click({ force: true}).then(() => {
            loginPage.cardLoginPage()
        })
    }


}