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
const Ajv = require("ajv");
const ajv = new Ajv({ allErrors: true });
let LOCAL_STORAGE_MEMORY = {};
const { faker } = require("@faker-js/faker");

Cypress.Commands.add("schemaValidate", (schemaName, data) => {
    const schema = require(`../support/contracts/${schemaName.split(".")[0]}/${schemaName}.json`);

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

Cypress.Commands.add('testDataCreateUser', () => {
  cy.writeFile('cypress/fixtures/testDataCreateUser.json', {
    'user':Cypress._.times(1, () => {
      return {
        'email':`${faker.internet.email()}`,
        'userName':`${faker.internet.userName()}`,
        'password': `${faker.string.alpha(8)}`
      }
    })
  })

});

Cypress.Commands.add("getCurrentTestData", () => {
    const setCurrentTestData = Cypress._.times(1, () => ({
      name: faker.string.uuid(),
      name: faker.commerce.productName(),
      price: faker.commerce.price(),
    }));

    cy.writeFile('cypress/fixtures/products.json', mockProducts);
    cy.readFile('./cypress/fixtures/example.json').then(content => { return content});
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

Cypress.Commands.add("postUsers", (userName, userEmail, userPassword, isAdm = "false") => {
    cy.request({
        method: "POST",
        url: `${Cypress.env("baseUrl")}usuarios`,
        body: { nome: userName, email: userEmail, password: userPassword, administrador: isAdm},
        failOnStatusCode: false,
       headers: {
            "Content-Type": "application/json",
        }
    }).then((postUsersResponse) => {
        return postUsersResponse;
    });
});

Cypress.Commands.add("postUsersMandatory", (userName, userEmail, userPassword, isAdm = "false") => {
    cy.request({
        method: "POST",
        url: `${Cypress.env("baseUrl")}usuarios`,
        body: { nome: userName, email: userEmail, password: userPassword, administrador: isAdm},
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