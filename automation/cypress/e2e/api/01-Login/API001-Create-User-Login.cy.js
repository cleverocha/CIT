
describe("API001 - Create User & Login", () => {

    context("API001 - Create User & Login - Successful scenarios", () => {

       // "Generate test data"
        beforeEach(() => {
            cy.testDataCreateUser();
        });

        it(`API001.1 - User Adm - Create user and perform system login`, () => {
            cy.fixture('testDataCreateUser').then((userData) => {
                cy.log(JSON.stringify(userData, null, 2));
                cy.postUsers(userData, "true").then((postUserResponse) => {
                    cy.statusCodeValidate(postUserResponse.status, 201).then(() => {
                        
                        cy.getUserByID(postUserResponse.body._id).then((getUserData) => {
                            cy.statusCodeValidate(getUserData.status, 200);
                            expect(postUserResponse.body._id).to.be.eq(getUserData.body._id);
                            expect(userData.userName).to.be.eq(getUserData.body.nome);
                            expect(userData.email).to.be.eq(getUserData.body.email);
                            expect(userData.password).to.be.eq(getUserData.body.password);
                        })
                    });
                })
                .then(() => {
                    cy.loginViaAPI(userData.email, userData.password).then((loginResponse) => {
                    cy.statusCodeValidate(loginResponse.status, 200);
                    })
                })
            })
        })

        it(`API001.2 - User NOT Adm - Create user and perform system login`, () => {
            
           cy.fixture('testDataCreateUser').then((userData) => {
                cy.log(JSON.stringify(userData, null, 2));
                cy.postUsers(userData).then((postUserResponse) => {
                    cy.statusCodeValidate(postUserResponse.status, 201).then(() => {
                        
                        cy.getUserByID(postUserResponse.body._id).then((getUserData) => {
                            cy.statusCodeValidate(getUserData.status, 200);
                            expect(postUserResponse.body._id).to.be.eq(getUserData.body._id);
                            expect(userData.userName).to.be.eq(getUserData.body.nome);
                            expect(userData.email).to.be.eq(getUserData.body.email);
                            expect(userData.password).to.be.eq(getUserData.body.password);
                        })
                    });
                })
                .then(() => {
                    cy.loginViaAPI(userData.email, userData.password).then((loginResponse) => {
                    cy.statusCodeValidate(loginResponse.status, 200);
                    })
                })
            })
        
        })
         
    });

    context("API002 - Create User & Login - Mandadory fields scenarios", () => {

       // "Generate test data"
        beforeEach(() => {
            cy.testDataCreateUser();
        });

        it(`API002.1 - User Adm - Create user without the userName`, () => {

            cy.fixture('testDataCreateUser').then((userData) => {
                userData.userName = "";
                cy.log(JSON.stringify(userData, null, 2));
                cy.postUsers(userData, "true").then((postUserResponse) => {
                    cy.statusCodeValidate(postUserResponse.status, 400).then(() => {
                        
                        expect(postUserResponse.body.nome).to.contains("nome não pode ficar em branco");
                          
                    });
                })
            })
        })

        it(`API002.2 - User Adm - Create user without the email`, () => {

            cy.fixture('testDataCreateUser').then((userData) => {
                userData.email = "";
                cy.log(JSON.stringify(userData, null, 2));
                cy.postUsers(userData, "true").then((postUserResponse) => {
                    cy.statusCodeValidate(postUserResponse.status, 400).then(() => {
                        
                        expect(postUserResponse.body.email).to.contains("email não pode ficar em branco");
                          
                    });
                })
            })
        })

        it(`API002.3 - User Adm - Create user without the password`, () => {

            cy.fixture('testDataCreateUser').then((userData) => {
                userData.password = "";
                cy.log(JSON.stringify(userData, null, 2));
                cy.postUsers(userData, "true").then((postUserResponse) => {
                    cy.statusCodeValidate(postUserResponse.status, 400).then(() => {
                        
                        expect(postUserResponse.body.password).to.contains("password não pode ficar em branco");
                          
                    });
                })
            })
        })
         
        it(`API002.4 - User Adm - Create user with all mandatory fields empty`, () => {

            cy.fixture('testDataCreateUser').then((userData) => {
                userData.userName = "";
                userData.email = "";
                userData.password = "";
                cy.log(JSON.stringify(userData, null, 2));
                cy.postUsers(userData, "true").then((postUserResponse) => {
                    cy.statusCodeValidate(postUserResponse.status, 400).then(() => {
                        
                        expect(postUserResponse.body.nome).to.contains("nome não pode ficar em branco");
                        expect(postUserResponse.body.email).to.contains("email não pode ficar em branco");
                        expect(postUserResponse.body.password).to.contains("password não pode ficar em branco");
                          
                    });
                })
            })
        })
    });
})