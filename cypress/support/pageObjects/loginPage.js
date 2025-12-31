class LoginPage {
  constructor() {
    this.pageLoad = "";
    this.usernameInput = "";
    this.passwordInput = "";
    this.loginButton = "";
    this.expectedInformation = "";
  }

  login(username, password) {
    cy.get(this.pageLoad, { timeout: 10000 }).should("be.visible");
    cy.wait(1000);
    cy.get(this.usernameInput, { timeout: 1000 })
      .should("be.visible")
      .type(username);
    cy.get(this.passwordInput, { timeout: 1000 })
      .should("be.visible")
      .type(password);
    cy.get(this.loginButton).should("be.visible").and("be.enabled").click();
    cy.get("@windowOpen").should("not.be.called");
    cy.get(this.expectedInformation, { timeout: 10000 }).should("be.visible");
    cy.get(this.loginButton).should("be.visible").and("be.enabled").click();
  }
}

export default new LoginPage();
