import CreateUser from "../../support/pageObjects/createUser/createUser";
import HomePage from "../../support/pageObjects/homePage/homePage";
import Login from "../../support/pageObjects/login/login";

const login = new Login();
const createUser = new CreateUser();
const homePage = new HomePage();

describe("UI001 - Create User & Login", () => {

    context("UI001.1 - Create User & Login - Successful scenarios", () => {

       // "Generate test data"
        beforeEach(() => {
            cy.testDataCreateUser();
        });

        it("UI001.1.1 - Login & Create user page validation flow", () => {
                cy.openLoginPage();
                login.cardLoginPage();
                login.clickOnLoginPageCadastrar();
                createUser.clickOnCreateUserPageEntrar();              
        });

        it("UI001.1.2 - User Adm - Create User & Login validation flow", () => {
            cy.fixture('testDataCreateUser').then((userData) => {
                delete userData['administrador'];
                cy.log(JSON.stringify(userData, null, 2));
                cy.openLoginPage();
                login.cardLoginPage();
                login.clickOnLoginPageCadastrar();
                createUser.cardCreateUserPage();
                createUser.enterCreateUserPageName(userData.userName);
                createUser.enterCreateUserPageEmail(userData.email);
                createUser.enterCreateUserPagePassword(userData.password);
                createUser.clickOnCreateUserPageAdminCheckbox();
                createUser.clickOnCreateUserPageCadastrarAdmin(userData.userName);
                homePage.clickOnHomePageNavBarLogout();
                login.enterLoginPageEmail(userData.email);
                login.enterLoginPagePassword(userData.password);
                login.clickOnLoginPageEntrar();
                homePage.cardHomePageAdmin(userData.userName);
                homePage.clickOnHomePageNavBarLogout();
            });
        });

        it("UI001.1.3 - User NOT Adm- Create User & Login validation flow", () => {
            cy.fixture('testDataCreateUser').then((userData) => {
                delete userData['administrador'];
                cy.log(JSON.stringify(userData, null, 2));
                cy.openLoginPage();
                login.cardLoginPage();
                login.clickOnLoginPageCadastrar();
                createUser.cardCreateUserPage();
                createUser.enterCreateUserPageName(userData.userName);
                createUser.enterCreateUserPageEmail(userData.email);
                createUser.enterCreateUserPagePassword(userData.password);
                createUser.clickOnCreateUserPageCadastrarNotAdmin();
                homePage.clickOnHomePageNavBarLogout();
                login.enterLoginPageEmail(userData.email);
                login.enterLoginPagePassword(userData.password);
                login.clickOnLoginPageEntrar();
                homePage.cardHomePageNotAdmin();
                homePage.clickOnHomePageNavBarLogout();
            });
        });
    });
    
    context("UI001.2 - Create User & Login - Mandatory fields scenarios", () => {

       // "Generate test data"
        beforeEach(() => {
            cy.testDataCreateUser();
        });

        it("UI001.2.1 - Create user page - Nome Mandatory fields validation flow", () => {
            cy.fixture('testDataCreateUser').then((userData) => {
                delete userData['administrador'];
                cy.log(JSON.stringify(userData, null, 2));
                cy.openLoginPage();
                login.cardLoginPage();
                login.clickOnLoginPageCadastrar();
                createUser.enterCreateUserPageEmail(userData.email);
                createUser.enterCreateUserPagePassword(userData.password);
                createUser.clickOnCreateUserPageMandatoryFields('Nome');              
            });
        });

        it("UI001.2.2 - Create user page - Email Mandatory fields validation flow", () => {
            cy.fixture('testDataCreateUser').then((userData) => {
                delete userData['administrador'];
                cy.log(JSON.stringify(userData, null, 2));
                cy.openLoginPage();
                login.cardLoginPage();
                login.clickOnLoginPageCadastrar();
                createUser.enterCreateUserPageName(userData.userName);
                createUser.enterCreateUserPagePassword(userData.password);
                createUser.clickOnCreateUserPageMandatoryFields('Email');              
            });
        });

        it("UI001.2.3 - Create user page - Password Mandatory fields validation flow", () => {
            cy.fixture('testDataCreateUser').then((userData) => {
                delete userData['administrador'];
                cy.log(JSON.stringify(userData, null, 2));
                cy.openLoginPage();
                login.cardLoginPage();
                login.clickOnLoginPageCadastrar();
                createUser.enterCreateUserPageName(userData.userName);
                createUser.enterCreateUserPageEmail(userData.email);
                createUser.clickOnCreateUserPageMandatoryFields('Password');              
            });
        });

    });

    context("UI001.3 - Create User & Login - Exception scenarios", () => {

        it("UI001.3.1 - User Adm - Create user and perform unique constraint validation", () => {
            // "Generate test data"
            cy.testDataCreateUser().then(() => {
                cy.createUserLoginViaAPI();
            });
        
            cy.fixture('testDataCreateUser').then((userData) => {
                delete userData['administrador'];
                cy.log(JSON.stringify(userData, null, 2));
                cy.openLoginPage();
                login.cardLoginPage();
                login.clickOnLoginPageCadastrar();
                createUser.cardCreateUserPage();
                createUser.enterCreateUserPageName(userData.userName);
                createUser.enterCreateUserPageEmail(userData.email);
                createUser.enterCreateUserPagePassword(userData.password);
                createUser.clickOnCreateUserPageAdminCheckbox();
                createUser.clickOnCreateUserPageCadastrarError();
                createUser.lblCreateUserPageText('Este email já está sendo usado'); 
            });
        });
    });
});