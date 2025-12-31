import LoginPage from "../support/pageObjects/loginPage.js";
import queueSetUp from "../support/pageObjects/queueSetUp.js";
import exemptionSetUp from "../support/pageObjects/exemptionSetUp.js";

Cypress.on("window:before:load", (win) => {
  cy.stub(win, "open").as("windowOpen");
});

beforeEach(() => {
  cy.visit("https://web.test");
  LoginPage.login("User", "Password");
});

describe("ExceptionTest1", () => {
  it("Change exception to E", () => {
    queueSetUp.queue();
    exemptionSetUp.exemptionNotExempt();
    // Execute the custom command with dynamic comp-id handling
    cy.executeUntilNotExempt({
      exemptionButtonSelector: exemptionSetUp.exemptionButton,
      okButtonSelector: exemptionSetUp.okButton,
      exemptionComboBoxSelector: exemptionSetUp.exemptionComboBox,
    });
  });
});
