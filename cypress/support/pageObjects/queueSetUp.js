class QueuePage {
    constructor() {
      this.queueLoad = '#wc-queue-btn';
      this.typeQueueDropBox = '#pq-show-me-sel > .mat-select-trigger > .mat-select-arrow-wrapper';//#pq-show-me-sel > .mat-select-trigger > .mat-select-arrow-wrapper
      this.toClaimOption = '#mat-option-78 > .mat-option-text';
      this.exemptionButton = '#pq-exemption-btn';
      this.dateStartButton = ':nth-child(1) > .mat-datepicker-input';
      this.dateEndButton = ':nth-child(2) > .mat-datepicker-input';
      this.expectedButton = '#pq-sc-release-btn';
      this.refrigNoButton = '#cd-noBtn';
    }
  
    queue() {
      //cy.contains('Close', { timeout: 10000 }).should('be.visible').and('not.disabled').type('{enter}');
      //cy.get(this.refrigNoButton, { timeout: 10000 }).should('be.visible').and('not.disabled').click();   
      cy.wait(4000);   
      cy.get(this.queueLoad, { timeout: 10000 }).should('be.visible').and('not.disabled').click();
      cy.wait(2000); 
      //cy.get(this.expectedButton, { timeout: 5000 }).should('be.visible').and('not.disabled');
      cy.get(this.typeQueueDropBox, { timeout: 5000 }).click({force: true});
      cy.get(this.toClaimOption, { timeout: 1000 }).should('be.visible').and('not.disabled').click();
      cy.get(this.exemptionButton, { timeout: 30000 }).should('not.disabled');
      cy.get('#alert-ok-btn', { timeout: 50000 }).should('be.visible').and('not.disabled').pressEnter();
      //cy.setCalendarDates('.mat-calendar-content', this.dateStartButton, this.dateEndButton); //for after 01
      cy.setCalendarDates('.mat-calendar-content', this.dateEndButton, this.dateStartButton); //for before 01
      //cy.get('#alert-ok-btn', { timeout: 70000 }).click();
    }
  }
  
  export default new QueuePage();