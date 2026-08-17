import HomePage from "../homePage/homePage";
import CreateUser from "../createUser/createUser";

const homePage = new HomePage();
const createUser = new CreateUser();

export default class Login {
    
    // ##### Login page objects #####

    // Main page

    mainLoginPage() {
        return cy.get('#root');
    }

    formLoginPage() {
        return this.mainLoginPage().find('form');
    }

    // Image

    imgLoginPageLogo() {
        return this.formLoginPage().find('img');
    }

    // Label

    lblLoginPageTitle() {
        return this.formLoginPage().find('h1');
    }

    lblLoginPageText(text) {
        return this.formLoginPage().contains(text);
    }

    // Input field

    inputLoginPageEmail() {
        return cy.get('[data-testid="email"]');
    }
    
    inputLoginPagePassword() {
        return cy.get('[data-testid="senha"]');
    }

    // Button

    btnLoginPageEntrar() {
        return cy.get('[data-testid="entrar"]');
    }

    btnLoginPageCadastrar() {
        return cy.get('[data-testid="cadastrar"]');
    }

    // Elements by page

    cardLoginPage() {
        this.imgLoginPageLogo();
        this.lblLoginPageTitle().contains('Login');
        this.inputLoginPageEmail();
        this.inputLoginPageEmail().should('have.attr', 'placeholder', 'Digite seu email');
        this.inputLoginPagePassword();
        this.inputLoginPagePassword().should('have.attr', 'placeholder', 'Digite sua senha');
        this.btnLoginPageEntrar();
        this.lblLoginPageText('Não é cadastrado?');
        this.btnLoginPageCadastrar();
    }

    // Actions

    enterLoginPageEmail(email) {
        this.inputLoginPageEmail().clear({ force: true }).type(email).then(() => {
            this.inputLoginPageEmail().should('have.value', email);
        })
    }

    enterLoginPagePassword(password) {
        this.inputLoginPagePassword().clear({ force: true }).type(password).then(() => {
            this.inputLoginPagePassword().should('have.value', password);
        })
    }

    clickOnLoginPageEntrarNotAdmin() {
        this.btnLoginPageEntrar().should('be.visible').click({ force: true}).then(() => {
            homePage.cardHomePageNotAdmin();
        })
    }

    clickOnLoginPageEntrar() {
        this.btnLoginPageEntrar().should('be.visible').click({ force: true}).then(() => {
            //homePage.cardHomePageNotAdmin();
        })
    }

    clickOnLoginPageCadastrar() {
        this.btnLoginPageCadastrar().should('be.visible').click({ force: true}).then(() => {
            createUser.cardCreateUserPage();
        })
    }

}