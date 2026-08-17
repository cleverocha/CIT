
describe("API001 - Create User & Login", () => {

    context("API001 - Create User & Login - Successful scenarios", () => {

       // "Generate test data"
        beforeEach(() => {
            cy.testDataCreateUser();
        });

        it(`API001.1 - User Adm - Create user and perform system login`, () => {
            cy.fixture('testDataCreateUser').then((userData) => {
                cy.log(JSON.stringify(userData, null, 2));
                cy.postUsers(userData.user[0].userName, userData.user[0].email, userData.user[0].password, "true").then((postUserResponse) => {
                    cy.statusCodeValidate(postUserResponse.status, 201).then(() => {
                        
                        cy.getUserByID(postUserResponse.body._id).then((getUserData) => {
                            cy.statusCodeValidate(getUserData.status, 200);
                            expect(postUserResponse.body._id).to.be.eq(getUserData.body._id);
                            expect(userData.user[0].userName).to.be.eq(getUserData.body.nome);
                            expect(userData.user[0].email).to.be.eq(getUserData.body.email);
                            expect(userData.user[0].password).to.be.eq(getUserData.body.password);
                        })
                    });
                })
                .then(() => {
                    cy.loginViaAPI(userData.user[0].email, userData.user[0].password).then((loginResponse) => {
                    cy.statusCodeValidate(loginResponse.status, 200);
                    })
                })
            })
        })

        it(`API001.2 - User NOT Adm - Create user and perform system login`, () => {
            
           cy.fixture('testDataCreateUser').then((userData) => {
                cy.log(JSON.stringify(userData, null, 2));
                cy.postUsers(userData.user[0].userName, userData.user[0].email, userData.user[0].password).then((postUserResponse) => {
                    cy.statusCodeValidate(postUserResponse.status, 201).then(() => {
                        
                        cy.getUserByID(postUserResponse.body._id).then((getUserData) => {
                            cy.statusCodeValidate(getUserData.status, 200);
                            expect(postUserResponse.body._id).to.be.eq(getUserData.body._id);
                            expect(userData.user[0].userName).to.be.eq(getUserData.body.nome);
                            expect(userData.user[0].email).to.be.eq(getUserData.body.email);
                            expect(userData.user[0].password).to.be.eq(getUserData.body.password);
                        })
                    });
                })
                .then(() => {
                    cy.loginViaAPI(userData.user[0].email, userData.user[0].password).then((loginResponse) => {
                    cy.statusCodeValidate(loginResponse.status, 200);
                    })
                })
            })
        
        })
         
    });

})