class QueuePage {
  constructor() {
    this.queueLoad = "";
    this.typeQueueDropBox = "";
    this.toClaimOption = "";
    this.exemptionButton = "";
    this.dateStartButton = "";
    this.dateEndButton = "";
    this.expectedButton = "";
    this.refrigNoButton = "";
  }

  queue() {
    cy.wait(4000);
    cy.get(this.queueLoad, { timeout: 10000 })
      .should("be.visible")
      .and("not.disabled")
      .click();
    cy.wait(2000);
    cy.get(this.typeQueueDropBox, { timeout: 5000 }).click({ force: true });
    cy.get(this.toClaimOption, { timeout: 1000 })
      .should("be.visible")
      .and("not.disabled")
      .click();
    cy.get(this.exemptionButton, { timeout: 30000 }).should("not.disabled");
    cy.get("#alert-ok-btn", { timeout: 50000 })
      .should("be.visible")
      .and("not.disabled")
      .pressEnter();
    cy.setCalendarDates(
      ".mat-calendar-content",
      this.dateEndButton,
      this.dateStartButton
    ); //for before 01
    //cy.get('#alert-ok-btn', { timeout: 70000 }).click();
  }
}

export default new QueuePage();
