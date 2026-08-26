import CreateUser from "../../support/pageObjects/createUser/createUser";
import HomePage from "../../support/pageObjects/homePage/homePage";
import Login from "../../support/pageObjects/login/login";

const login = new Login();
const createUser = new CreateUser();
const homePage = new HomePage();

describe("UI002 - Home page - Nav bar options", () => {

    context("UI002.1 - Admin nav bar options - Successful scenarios", () => {
        
        // "Generate test data"
        before(() => {
            cy.testDataCreateUser("true").then(() => {
                cy.createUserLoginViaAPI();
            })
        });

        it("UI002.1.1 - Admin Create Users nav bar option", () => {
            cy.openBackgroundHomePage();
            homePage.clickOnHomePageNavBarCadastrarUsuarios()           
        });

        it("UI002.1.2 - Admin User list nav bar option", () => {
            cy.openBackgroundHomePage();
            homePage.clickOnHomePageNavBarListarUsuarios()           
        });

        it("UI002.1.3 - Admin Create Products nav bar option", () => {
            cy.openBackgroundHomePage();
            homePage.clickOnHomePageNavBarCadastrarProdutos()           
        });

        it("UI002.1.4 - Admin Product list nav bar option", () => {
            cy.openBackgroundHomePage();
            homePage.clickOnHomePageNavBarListarProdutos()           
        });

        it("UI002.1.5 - Admin Reports nav bar option", () => {
            cy.openBackgroundHomePage();
            homePage.clickOnHomePageNavBarRelatorios()           
        });

    });

    context("UI002.2 - Not Admin nav bar options - Successful scenarios", () => {
        
        // "Generate test data"
        before(() => {
            cy.testDataCreateUser().then(() => {
                cy.createUserLoginViaAPI();
            })
        });

        it("UI002.2.1 - NOT Admin Shopping list nav bar option", () => {
            cy.openBackgroundHomePage();
            homePage.clickOnHomePageNavBarListarCompras()           
        });

        it("UI002.2.2 - NOT Admin Chart nav bar option", () => {
            cy.openBackgroundHomePage();
            homePage.clickOnHomePageNavBarCarrinho()           
        });

    });

});