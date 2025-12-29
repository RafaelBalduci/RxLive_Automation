class exemptionPage {
    constructor() {
      this.exemptionButton = '#pq-exemption-btn';
      this.exemptionExemptFilter = '[aria-colindex="4"] > .ag-cell-label-container > .ag-header-cell-label';
      this.firstTableValue = '.ag-row-focus > [aria-colindex="1"]';
      //this.firstTableValue = '[row-index="1"] > [aria-colindex="4"]';
      this.secondTableValue = '[row-index="1"] > [aria-colindex="2"]';
      //this.secondTableValue = '[row-index="1"] > [aria-colindex="5"]';
      this.exemptionComboBox = '#d-se-exemptionsComboBox';
      this.okButton = '#d-se-okButton';
      this.exemptioNameFilter = '.ag-header-row > [aria-colindex="2"]';
      this.exemptionLabel = '.rx-rtec-label > font'
    }
  
    exemptionNotExempt() {
        cy.get(this.exemptionExemptFilter).click();
        //cy.get('#alert-ok-btn', { timeout: 70000 }).click();
        cy.get(this.firstTableValue, { timeout: 1000 }).should('be.visible').click();//select first value of the table
        //cy.get('#alert-ok-btn', { timeout: 50000 }).should('be.visible').and('not.disabled').pressEnter();
        cy.get(this.exemptionButton, { timeout: 30000 }).should('be.visible').and('not.disabled').click();//click exception button
        cy.get(this.okButton, { timeout: 10000 }).should('be.visible').and('not.disabled');
        cy.wait(1000);
        cy.get(this.exemptionLabel).then(($typeExemption) => {
          const text = $typeExemption.text();
          if (text == 'RTEC: No exemption found. Please obtain an exemption declaration including signature.') {
            cy.get(this.exemptionComboBox, { timeout: 10000 }).should('be.visible').and('not.disabled').click(); // Click exemption drop-box
            cy.contains('E: has a valid medical exemption certificate', { timeout: 3000 }).click(); // Select E: has a valid medical exemption certificate
            cy.get(this.okButton, { timeout: 3000 }).should('not.disabled').click(); // Click ok for exemption
          } else {
            cy.get(this.okButton, { timeout: 3000 }).should('not.disabled').click();
          }
        });
        cy.wait(1000);
        cy.get(this.secondTableValue, { timeout: 3000 }).should('be.visible').click();//select second value of the table
    }
  }
  
  export default new exemptionPage();