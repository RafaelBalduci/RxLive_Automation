import LoginPage from '../support/pageObjects/loginPage.js';
import queueSetUp from '../support/pageObjects/queueSetUp.js';
import exemptionSetUp from '../support/pageObjects/exemptionSetUp.js';

Cypress.on('window:before:load', (win) => {
  cy.stub(win, 'open').as('windowOpen');
});

//Cypress.on('window:before:load', (win) => {
//  // Stub window.open to prevent pop-ups from being opened
//  cy.stub(win, 'open').callsFake(() => {
//    // Optionally, log a message or handle it as needed
//    console.log('Blocked a pop-up');
//  }).as('windowOpen');
//});

beforeEach(() => {
  cy.visit ('https://app1.rxweb.co.uk/app/prescription-queue')
  LoginPage.login('Saeed.z', 'Rxlive1111!');
})

describe('ExceptionTest1', () => {

  it('Change exception to E', () => {

    queueSetUp.queue();
    exemptionSetUp.exemptionNotExempt();
    //cy.executeUntilNotExempt({
    //  exemptionButtonSelector: exemptionSetUp.exemptionButton,
    //  okButtonSelector: exemptionSetUp.okButton,
    //  exemptionComboBoxSelector: exemptionSetUp.exemptionComboBox,
    //  secondTableValueSelector: exemptionSetUp.secondTableValue
    //});
    // Execute the custom command with dynamic comp-id handling
    cy.executeUntilNotExempt({
      exemptionButtonSelector: exemptionSetUp.exemptionButton,
      okButtonSelector: exemptionSetUp.okButton,
      exemptionComboBoxSelector: exemptionSetUp.exemptionComboBox,
    });

  })
})

//describe('ExceptionTest1', () => {
//
//  it('Change exception to E', () => {
//
//    queueSetUp.queue();
//    exemptionSetUp.exemptionNotExempt();
//
//  })
//})