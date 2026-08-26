import Login from "../login/login";
import HomePage from "../homePage/homePage";

const loginPage = new Login();
const homePage = new HomePage();

export default class CreateUser {
    
    // ##### Add User page objects #####

    // Main page

    mainCreateUserPage() {
        return cy.get('#root');
    }

    formCreateUserPage() {
        return this.mainCreateUserPage().find('form');
    }

    // Image

    imgCreateUserPageLogo() {
        return this.formCreateUserPage().find('img');
    }

    // Label

    lblCreateUserTitle() {
        return this.mainCreateUserPage().find('h2');
    }

    lblCreateUserPageText(text) {
        return this.mainCreateUserPage().contains(text);
    }

    // Input field

    inputCreateUserPageName() {
        return cy.get('[data-testid="nome"]');
    }

    inputCreateUserPageEmail() {
        return cy.get('[data-testid="email"]');
    }
    
    inputCreateUserPagePassword() {
        return cy.get('[data-testid="password"]');
    }

    // Button

    btnCreateUserPageEntrar() {
        return cy.get('[data-testid="entrar"]');
    }

    btnCreateUserPageCadastrar() {
        return cy.get('[data-testid="cadastrar"]');
    }

    // Checkbox

    checkboxCreateUserPageAdmin() {
        return cy.get('[data-testid="checkbox"]');
    }

    // Elements by page

    cardCreateUserPage() {
        this.imgCreateUserPageLogo();
        this.lblCreateUserTitle().contains('Cadastro');
        this.inputCreateUserPageName();
        this.inputCreateUserPageName().should('have.attr', 'placeholder', 'Digite seu nome');
        this.inputCreateUserPageEmail();
        this.inputCreateUserPageEmail().should('have.attr', 'placeholder', 'Digite seu email');
        this.inputCreateUserPagePassword();
        this.inputCreateUserPagePassword().should('have.attr', 'placeholder', 'Digite sua senha');
        this.checkboxCreateUserPageAdmin();
        this.lblCreateUserPageText('Cadastrar como administrador?');
        this.btnCreateUserPageCadastrar();
        this.lblCreateUserPageText('Já é cadastrado?');
        this.btnCreateUserPageEntrar();
    }

    // Actions

    enterCreateUserPageName(name) {
        this.inputCreateUserPageName().clear({ force: true }).type(name).then(() => {
            this.inputCreateUserPageName().should('have.value', name);
        })
    }

    enterCreateUserPageEmail(email) {
        this.inputCreateUserPageEmail().clear({ force: true }).type(email).then(() => {
            this.inputCreateUserPageEmail().should('have.value', email);
        })
    }

    enterCreateUserPagePassword(password) {
        this.inputCreateUserPagePassword().clear({ force: true }).type(password).then(() => {
            this.inputCreateUserPagePassword().should('have.value', password);
        })
    }

    clickOnCreateUserPageAdminCheckbox() {
        this.checkboxCreateUserPageAdmin().should('be.visible').check({ force: true});
    }

    clickOnCreateUserPageEntrar() {
        this.btnCreateUserPageEntrar().should('be.visible').click({ force: true}).then(() => {
            loginPage.cardLoginPage();
        })
    }

    clickOnCreateUserPageCadastrarNotAdmin() {
        cy.intercept("GET", `${Cypress.env("baseUrl")}usuarios`, (request) => {
                return request;
            }).as("getUsuarios");

        this.btnCreateUserPageCadastrar().should('be.visible').click({ force: true}).then(() => {
            this.lblCreateUserPageText('Cadastro realizado com sucesso');
            cy.wait("@getUsuarios").then(() => {
                homePage.cardHomePageNotAdmin();
            });
        });
    }

    clickOnCreateUserPageCadastrarAdmin(userName) {
        cy.intercept("GET", `${Cypress.env("baseUrl")}usuarios`, (request) => {
                return request;
            }).as("getUsuarios");

        this.btnCreateUserPageCadastrar().should('be.visible').click({ force: true}).then(() => {
            this.lblCreateUserPageText('Cadastro realizado com sucesso');
            cy.wait("@getUsuarios").then(() => {
                homePage.cardHomePageAdmin(userName);
            });
        });
    }

    clickOnCreateUserPageCadastrarError() {
        this.btnCreateUserPageCadastrar().should('be.visible').click({ force: true});
    }

    clickOnCreateUserPageMandatoryFields(fieldName) {
        this.btnCreateUserPageCadastrar().should('be.visible').click({ force: true}).then(() => {
            this.lblCreateUserPageText(`${fieldName} é obrigatório`)
        })
    }

}