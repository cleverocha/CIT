// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
import Login from "./pageObjects/login/login";
import HomePage from "./pageObjects/homePage/homePage";

const Ajv = require("ajv");
const ajv = new Ajv({ allErrors: true });
let LOCAL_STORAGE_MEMORY = {};
const { faker } = require("@faker-js/faker");
const loginPage = new Login();
const homePage = new HomePage();

Cypress.Commands.add("schemaValidate", (schemaName, data) => {
    //const schema = require(`../support/contracts/${schemaName.split(".")[0]}/${schemaName}.json`);
    const schema = require(`../support/contracts/${schemaName}.json`);

    const validate = ajv.compile(schema);
    const isValid = validate(data);

    expect(isValid).to.be.equals(true, 
        isValid
            ? "No schema errors"
            : `Schema validation error: ${JSON.stringify(
                validate.errors,
                null,
                4
            )} \n data: ${data}`
    );
});

Cypress.Commands.add("statusCodeValidate", (currentStatus, expectedStatus) => {
    expect(currentStatus).to.be.eq(expectedStatus);
});

Cypress.Commands.add('testDataCreateUser', (isAdmin="false") => {
  return cy.writeFile('cypress/fixtures/testDataCreateUser.json', {
        email:`${faker.internet.email()}`,
        userName:`${faker.internet.userName()}`,
        password: `${faker.string.alpha(8)}`,
        administrador: isAdmin
      })
});

Cypress.Commands.add("openLoginPage", () => {
    cy.visit(`${Cypress.env("baseUrlFront")}`).then(() => {
        loginPage.cardLoginPage();
    });

});

Cypress.Commands.add("openBackgroundHomePage", () => {

    cy.fixture('testDataCreateUser').then((userData) => {
        cy.log(JSON.stringify(userData, null, 2));

        cy.loginSessionAPI(userData.email, userData.password, userData.userName);

        cy.wait(500).then(() => {
            if (userData.administrador=="true") {
                cy.visit(`${Cypress.env("baseUrlFront")}admin/home`)    
            } else {
                cy.visit(`${Cypress.env("baseUrlFront")}home`)
            }
        });
        
    });
    
});

Cypress.Commands.add("loginViaAPI", (userEmail, userPassword) => {
    cy.request({
        method: "POST",
        url: `${Cypress.env("baseUrl")}login`,
        body: { email: userEmail, password: userPassword },
        failOnStatusCode: false,
       headers: {
            "Content-Type": "application/json",
        }
    }).then((loginResponse) => {
        return loginResponse;
    });
});

Cypress.Commands.add("createUserLoginViaAPI", () => {
    cy.fixture('testDataCreateUser').then((userData) => {
        cy.log(JSON.stringify(userData, null, 2));
        cy.postUsers(userData).then((postUserResponse) => {
            cy.schemaValidate("create.user.success", postUserResponse.body);
            cy.statusCodeValidate(postUserResponse.status, 201).then(() => {
                            
                cy.getUserByID(postUserResponse.body._id).then((getUserData) => {
                    cy.schemaValidate("get.user.byid.success", getUserData.body);
                    cy.statusCodeValidate(getUserData.status, 200);
                    expect(postUserResponse.body._id).to.be.eq(getUserData.body._id);
                    expect(userData.userName).to.be.eq(getUserData.body.nome);
                    expect(userData.email).to.be.eq(getUserData.body.email);
                    expect(userData.password).to.be.eq(getUserData.body.password);
                });
            });
        }).then(() => {
            cy.loginViaAPI(userData.email, userData.password).then((loginResponse) => {
                cy.schemaValidate("login.success", loginResponse.body);
                cy.statusCodeValidate(loginResponse.status, 200);
            })
        })
})
});

Cypress.Commands.add("createUserLoginSession", () => {
    cy.fixture('testDataCreateUser').then((userData) => {
        cy.log(JSON.stringify(userData, null, 2));
           
        cy.postUsers(userData).then((postUserResponse) => {
            cy.schemaValidate("create.user.success", postUserResponse.body);    
            cy.statusCodeValidate(postUserResponse.status, 201).then(() => {
                        
                cy.getUserByID(postUserResponse.body._id).then((getUserData) => {
                    cy.schemaValidate("get.user.byid.success", getUserData.body);
                    cy.statusCodeValidate(getUserData.status, 200);
                    expect(postUserResponse.body._id).to.be.eq(getUserData.body._id);
                    expect(userData.userName).to.be.eq(getUserData.body.nome);
                    expect(userData.email).to.be.eq(getUserData.body.email);
                    expect(userData.password).to.be.eq(getUserData.body.password);
                });
            });
                
        }).then(() => {
            cy.loginSessionAPI(userData.email, userData.password, userData.userName)
                    
        }).then(() => {
            return userData;
        });
            
    })
    
});

Cypress.Commands.add("loginSessionAPI", (userEmail, userPassword, userName) => {

    cy.session([userEmail, userPassword, userName], () => {

        cy.request({
        method: "POST",
        url: `${Cypress.env("baseUrl")}login`,
        body: { email: userEmail, password: userPassword },
        failOnStatusCode: false,
       headers: {
            "Content-Type": "application/json",
        }
    }).then((loginResponse) => { 
        window.localStorage.setItem("serverest/userEmail", userEmail);
        window.localStorage.setItem("serverest/userNome", userName);
        window.localStorage.setItem("serverest/userToken", JSON.stringify(loginResponse.body.authorization));
        window.localStorage.setItem("products", "[]");
    });
    },
    {
        cacheAcrossSpecs: false,
    })
    
});

Cypress.Commands.add("postUsers", (userData) => {
        cy.request({
            method: "POST",
            url: `${Cypress.env("baseUrl")}usuarios`,
            body: { nome: userData.userName, email: userData.email, password: userData.password, administrador: userData.administrador},
            failOnStatusCode: false,
        headers: {
                "Content-Type": "application/json",
            }
        }).then((postUsersResponse) => {
            return postUsersResponse;
        });
});

Cypress.Commands.add("getUserByID", (userID) => {
    cy.request({
        method: "GET",
        url: `${Cypress.env("baseUrl")}usuarios/${userID}`,
        failOnStatusCode: false,
        headers: {
            "Content-Type": "application/json",
        }
    }).then((getUserResponse) => {
        return getUserResponse;
    });
});