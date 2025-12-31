class exemptionPage {
  constructor() {
    this.exemptionButton = "";
    this.exemptionExemptFilter = "";
    this.firstTableValue = "";
    this.secondTableValue = "";
    this.exemptionComboBox = "";
    this.okButton = "";
    this.exemptioNameFilter = "";
    this.exemptionLabel = "";
  }

  exemptionNotExempt() {
    cy.get(this.exemptionExemptFilter).click();
    cy.get(this.firstTableValue, { timeout: 1000 })
      .should("be.visible")
      .click(); //select first value of the table
    cy.get(this.exemptionButton, { timeout: 30000 })
      .should("be.visible")
      .and("not.disabled")
      .click(); //click exception button
    cy.get(this.okButton, { timeout: 10000 })
      .should("be.visible")
      .and("not.disabled");
    cy.wait(1000);
    cy.get(this.exemptionLabel).then(($typeExemption) => {
      const text = $typeExemption.text();
      if (text == "signature.") {
        cy.get(this.exemptionComboBox, { timeout: 10000 })
          .should("be.visible")
          .and("not.disabled")
          .click(); // Click exemption drop-box
        cy.contains("Certificate", {
          timeout: 3000,
        }).click(); // Select E: has a valid medical exemption certificate
        cy.get(this.okButton, { timeout: 3000 }).should("not.disabled").click(); // Click ok for exemption
      } else {
        cy.get(this.okButton, { timeout: 3000 }).should("not.disabled").click();
      }
    });
    cy.wait(1000);
    cy.get(this.secondTableValue, { timeout: 3000 })
      .should("be.visible")
      .click(); //select second value of the table
  }
}

export default new exemptionPage();
