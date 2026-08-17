import Login from "../../support/pageObjects/login/login";
import CreateUser from "../../support/pageObjects/createUser/createUser";
import HomePage from "../../support/pageObjects/homePage/homePage";

const loginPage = new Login();
const createUser = new CreateUser();
const homePage = new HomePage();

describe("UI001 - Create User & Login", () => {

    context("UI001 - Create User & Login - Successful scenarios", () => {

       // "Generate test data"
        beforeEach(() => {
            cy.testDataCreateUser();
        });

        it('UI001.1 - Login & Create user page validation flow', () => {
                cy.openLoginPage();
                //loginPage.cardLoginPage();
                //loginPage.clickOnLoginPageCadastrar();
                //createUser.clickOnCreateUserPageEntrar();              
        })

        it.skip('UI001.1 - User Adm- Create User & Login validation flow', () => {
            cy.fixture('testDataCreateUser').then((userData) => {
                cy.log(JSON.stringify(userData, null, 2));
                cy.openLoginPage();
                loginPage.cardLoginPage();
                loginPage.clickOnLoginPageCadastrar();
                createUser.enterAddUserPageName(userData.userName);
                createUser.enterAddUserPageEmail(userData.email);
                createUser.enterAddUserPagePassword(userData.password);
                createUser.clickOnAddUserPageCadastrarNotAdmin();
                homePage.clickOnHomePageLogout();
            //  loginPage.enterLoginPageEmail(userData.email);
                //loginPage.enterLoginPagePassword(userData.password);
                //loginPage.clickOnLoginPageEntrarNotAdmin();
                //homePage.clickOnHomePageLogout();
            })
        })

       }) 
})