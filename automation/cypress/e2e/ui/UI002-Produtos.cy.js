import CreateUser from "../../support/pageObjects/createUser/createUser";
import HomePage from "../../support/pageObjects/homePage/homePage";
import Login from "../../support/pageObjects/login/login";

const login = new Login();
const createUser = new CreateUser();
const homePage = new HomePage();

describe("UI002 - Create and List Products", () => {

    // "Generate test data"
    before(() => {
        cy.testDataCreateUser("true");
    });

    context("UI002 - Create Products - Successful scenarios", () => {

        it('UI002.1 - Create product page validation flow', () => {
                cy.openBackgroundHomePage();
                homePage.clickOnHomePageNavBarCadastrarProdutos()           
        });

    });

});