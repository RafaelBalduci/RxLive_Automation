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
Cypress.Commands.add('waitForTableDataChange', (tableSelector, dataSelector) => {
    return cy.get(tableSelector).then($table => {
      const initialData = $table.find(dataSelector).text(); // Assuming dataSelector targets specific data
  
      return cy.wait(1000); // Adjust waiting time based on expected update speed (might need tweaking)
    }).then(() => {
      return cy.get(tableSelector).then($table => {
        const newData = $table.find(dataSelector).text();
  
        if (newData !== initialData) {
          return; // Success condition, data changed
        } else {
          return cy.waitForTableDataChange(tableSelector, dataSelector); // Recursive call to wait again
        }
      });
    });
  });
  
  Cypress.Commands.add('pressEnter', { prevSubject: false }, () => {
    cy.get('#alert-ok-btn', { timeout: 150000 }).should('be.visible').and('not.disabled').click();
  });

/**
 * Sets the date of two calendar inputs to the 1st of the last month and the 1st of the current month.
 * 
 * @param {string} calendarContentSelector - Selector for the calendar content container.
 * @param {string} firstCalendarSelector - Selector for the first calendar input.
 * @param {string} secondCalendarSelector - Selector for the second calendar input.
 */

Cypress.Commands.add('setCalendarDates', (
  calendarContentSelector = '.mat-calendar-content',
  secondCalendarSelector = ':nth-child(1) > .mat-calendar-body-cell',
  firstCalendarSelector = ':nth-child(2) > [data-mat-col="0"]'
) => {
  const today = new Date();
  const nextMonth = new Date(today.getFullYear(), today.getMonth() + 1, 1);
  const currentMonth = new Date(today.getFullYear(), today.getMonth(), 1);

  const navigateCalendar = (inputSelector, targetDate) => {
      //cy.pressEnter();
      cy.get(inputSelector).click();

      const navigate = () => {
          cy.get('.mat-calendar-period-button').then(($periodButton) => {
              const currentMonthYear = $periodButton.text().trim();
              const [currentMonthName, currentYear] = currentMonthYear.split(' ');
              let calendarDate = new Date(`${currentMonthName} 1, ${currentYear}`);

              let monthDiff = (targetDate.getMonth() - calendarDate.getMonth() + 12) % 12;
              let yearDiff = targetDate.getFullYear() - calendarDate.getFullYear();

              if (yearDiff > 0) {
                  monthDiff += 12 * yearDiff;
              } else if (yearDiff < 0) {
                  monthDiff += 12 * yearDiff;
              }

              if (monthDiff > 0) {
                  cy.get('.mat-calendar-next-button').click().then(navigate);
                  cy.wait(100);
              } else if (monthDiff < 0) {
                  cy.get('.mat-calendar-previous-button').click().then(navigate);
                  cy.wait(100);
              } else {
                  cy.get(calendarContentSelector).find('.mat-calendar-body-cell').contains('1').click();
              }
          });
      };

      navigate();
  };

  navigateCalendar(secondCalendarSelector, nextMonth);

  // Check row count and handle popup accordingly (FIRST WAIT - 30 seconds max)
  cy.get('#pq-row-count').should('exist').then(($rowCount) => {
      const rowCountText = $rowCount.text();
      const numResults = parseInt(rowCountText.split(' ')[0].replace(/,/g, ''));

      if (numResults > 5000) {
          cy.wait(30000); // 30 seconds wait for the first wait
          cy.get('.cdk-overlay-pane button').contains('OK').click({force: true});
      } else {
          cy.wait(5000);
          cy.pressEnter();
      }
  });

  navigateCalendar(firstCalendarSelector, currentMonth);

  // Check row count and handle popup accordingly (SECOND WAIT - 1 minute 30 seconds max)
  cy.get('#pq-row-count').should('exist').then(($rowCount) => {
      const rowCountText = $rowCount.text();
      const numResults = parseInt(rowCountText.split(' ')[0].replace(/,/g, ''));

      if (numResults > 4000) {
          //cy.wait(90000); // 1 minute 30 seconds wait for the second wait
          //cy.get('.cdk-overlay-pane button').contains('OK').click({force: true});
      } else {
          cy.pressEnter();
      }
  });
});



//Cypress.Commands.add('setCalendarDates', (
//    calendarContentSelector = '.mat-calendar-content',
//    secondCalendarSelector = ':nth-child(1) > .mat-calendar-body-cell', 
//    firstCalendarSelector = ':nth-child(2) > [data-mat-col="0"]'
//  ) => {
//    const today = new Date();
//    const firstDayOfNextMonth = new Date(today.getFullYear(), today.getMonth(), 1); //after 1st of month
//    const firstDayOfCurrentMonth = new Date(today.getFullYear(), today.getMonth()- 1, 1); //after 1st of month//
//    //const firstDayOfNextMonth = new Date(today.getFullYear(), today.getMonth()+1, 1); //before 1st of month
//    //const firstDayOfCurrentMonth = new Date(today.getFullYear(), today.getMonth(), 1); //before 1st of month
//  
//    const formatDate = (date) => {
//      const day = ('0' + date.getDate()).slice(-2);
//      const month = ('0' + (date.getMonth() + 1)).slice(-2);
//      const year = date.getFullYear();
//      return `${day}/${month}/${year}`;
//    };
//  
//    const monthShortNames = [" JAN ", " FEB ", " MAR ", " APR ", " MAY ", " JUN ", " JUL ", " AUG ", " SEP ", " OCT ", " NOV ", " DEC "];
//    
//    const lastMonthDate = formatDate(firstDayOfCurrentMonth);
//    const currentMonthDate = formatDate(firstDayOfNextMonth);
//  
//    const selectFirstDayOfMonth = (inputSelector, targetDate) => {
//      cy.wait(10000);
//      cy.get(inputSelector, { timeout: 70000 }).should('be.visible').and('not.disabled').click();
//  
//      const targetMonthShort = monthShortNames[targetDate.getMonth()];
//      
//      if(targetMonthShort == ' DEZ '){
//        
//      }
//      else{
//        cy.get('.mat-calendar-next-button').click();
//      };//
//      cy.get(calendarContentSelector).find('.mat-calendar-body-label').contains(targetMonthShort).invoke('text').then(currentDateText => {
//        const currentMonthShort = currentDateText;//
//        cy.log(targetMonthShort);
//        cy.log(currentMonthShort);
//        cy.log(calendarContentSelector);//
//        if (currentMonthShort !== targetMonthShort) {
//          // Click the previous month button until the target month is reached
//          cy.get(calendarContentSelector, { timeout: 1000 }).should('be.visible').find('.mat-calendar-previous-button').click({ multiple: true });
//          selectFirstDayOfMonth(inputSelector, targetDate);
//          cy.pressEnter();
//        } else {
//          // Target month reached, click on the 1st day
//          cy.get(calendarContentSelector, { timeout: 1000 }).should('be.visible').find('.mat-calendar-body-cell').contains('1').click();
//          if(targetMonthShort == ' JAN '){
//        
//          }
//          else{
//            cy.get('body').then(($body) => {
//              if ($body.find('#alert-ok-btn').length > 0) {
//                cy.get('#alert-ok-btn', { timeout: 60000 }).should('be.visible').and('not.disabled').then(($el) => {
//                  if ($el.length) {
//                    cy.wrap($el).pressEnter();
//                  }
//                });
//              } else {
//                cy.log('.p-3 element not found, continuing...');
//                cy.get('body').then((body) => {
//                  if (body.find('#alert-ok-btn').length > 0) {
//                    cy.get('#alert-ok-btn', { timeout: 60000 }).click();
//                  }
//              });
//                
//              }
//            });
//            cy.get('#alert-ok-btn', { timeout: 70000 }).click()
//          };
//        }
//      });
//    };//
//    selectFirstDayOfMonth(secondCalendarSelector, firstDayOfNextMonth);
//    selectFirstDayOfMonth(firstCalendarSelector, firstDayOfCurrentMonth);
//    
//  });
  
// Custom command to execute actions until the text is different than "Not Exempt"
//Cypress.Commands.add('executeUntilNotExempt', ({
//    exemptionButtonSelector,
//    okButtonSelector,
//    exemptionComboBoxSelector,
//    secondTableValueSelector
//  }) => {
//    // Define a function to check if the text is "Not Exempt"
//    const isNotExempt = () => {
//      return cy.get('.ag-row-first > [aria-colindex="4"] > .ng-star-inserted > div > span').invoke('text').then(text => {
//        return text.trim() !== 'Not Exempt';
//      });
//    };
//  
//    // Execute the loop while the text is "Not Exempt"
//    cy.wrap().then(() => {
//      cy.log('Starting the loop...');
//      let iteration = 0;
//      while (true) {
//        cy.log(`Iteration ${iteration}`);
//        cy.get(exemptionButtonSelector).click(); // Click exception button
//        cy.get(okButtonSelector, { timeout: 10000 }).should('be.visible').and('not.disabled');
//        cy.get(exemptionComboBoxSelector, { timeout: 10000 }).should('be.visible').and('not.disabled').click(); // Click exemption drop-box
//        cy.contains('E: has a valid medical exemption certificate', { timeout: 3000 }).click(); // Select E: has a valid medical exemption certificate
//        cy.get(okButtonSelector, { timeout: 3000 }).should('not.disabled').click(); // Click ok for exemption
//        cy.wait(1000);
//        cy.get(secondTableValueSelector, { timeout: 3000 }).should('be.visible').click(); // Select second value of the table
//        iteration++;
//  
//        // Check if the text is different than "Not Exempt", and break the loop if true
//        cy.wrap(null).then(() => {
//          isNotExempt().then(notExempt => {
//            if (notExempt) {
//              cy.log('Text is different than "Not Exempt". Ending loop.');
//              return false;
//            }
//          });
//        });
//      }
//    });
//  });

// Custom command to execute actions until the text is different than "Not Exempt"
//Cypress.Commands.add('executeUntilNotExempt', ({
//  exemptionButtonSelector,
//  okButtonSelector,
//  exemptionComboBoxSelector,
//  secondTableValueSelector
//}) => {
//  // Define a function to check if the text is "Not Exempt"
//  const isNotExempt = () => {
//    return cy.get('[row-index="1"] > [aria-colindex="4"] > .ng-star-inserted > div > span').invoke('text').then(text => {
//      return text.trim() !== 'Not Exempt';
//    });
//  };//
//  // Define a recursive function to perform the actions and check the condition
//  const performActions = (iteration = 0) => {
//    cy.log(`Iteration ${iteration}`);
//    cy.get(exemptionButtonSelector).click(); // Click exception button
//    cy.wait(1000);
//    cy.get(okButtonSelector, { timeout: 10000 }).should('not.disabled');
//    cy.wait(1000);
//    cy.get('.rx-rtec-label > font').then(($typeExemption) => {
//      const text = $typeExemption.text();
//      if (text === 'RTEC: No exemption found, Please obtain an exemption declaration including signature') {
//        cy.get(exemptionComboBoxSelector, { timeout: 10000 }).should('be.visible').and('not.disabled').click(); // Click exemption drop-box
//        cy.contains('E: has a valid medical exemption certificate', { timeout: 3000 }).click(); // Select E: has a valid medical exemption certificate
//        cy.get(okButtonSelector, { timeout: 3000 }).should('not.disabled').click(); // Click ok for exemption
//      } else {
//        cy.get(okButtonSelector, { timeout: 3000 }).should('not.disabled').click();
//      }
//    });
//    cy.wait(1000);
//    cy.get(secondTableValueSelector, { timeout: 3000 }).should('be.visible').click(); // Select second value of the table//
//    // Check if the text is different than "Not Exempt"
//    isNotExempt().then(notExempt => {
//      if (notExempt) {
//        cy.log('Text is different than "Not Exempt". Ending loop.');
//      } else {
//        // If the text is still "Not Exempt", recurse
//        performActions(iteration + 1);
//      }
//    });
//  };//
//  // Start the recursive function
//  performActions();
//});

Cypress.Commands.add('executeUntilNotExempt', ({
  exemptionButtonSelector,
  okButtonSelector,
  exemptionComboBoxSelector,
  startingRowIndex = 2 // Start from row index 1 by default
}) => {

  // Define a function to check if the text is "Not Exempt"
  const isNotExempt = (rowIndex) => {
    return cy.get(`[row-index="${rowIndex}"] > [aria-colindex="4"] > .ng-star-inserted > div > span`)
      .invoke('text')
      .then(text => {
        return text.trim() !== 'Not Exempt';
      });
  };

  // Define a recursive function to perform the actions and check the condition
  const performActions = (iteration = 0, rowIndex = startingRowIndex) => { // Start from the provided row index
    cy.log(`Iteration: ${iteration}, Row Index: ${rowIndex}`);
    
    // Click exemption button
    cy.get(exemptionButtonSelector).scrollIntoView().click();
    cy.wait(1000);

    // Ensure the OK button is not disabled
    cy.get(okButtonSelector, { timeout: 10000 }).should('not.be.disabled');
    cy.wait(1000);

    // Check the exemption label and act accordingly
    cy.get('.rx-rtec-label > font').then(($typeExemption) => {
      const text = $typeExemption.text();
      
      if (text === 'RTEC: No exemption found. Please obtain an exemption declaration including signature.') {
        // Scroll the dropdown into view, click it and select the exemption option
        cy.get(exemptionComboBoxSelector, { timeout: 10000 })
          .scrollIntoView()
          .should('be.visible')
          .and('not.be.disabled')
          .click();

        // Ensure the target option is visible, then select it
        cy.contains('E: has a valid medical exemption certificate', { timeout: 5500 })
          .scrollIntoView()
          .click();

        // Click the OK button after selecting the option
        cy.get(okButtonSelector, { timeout: 3000 })
          .should('not.be.disabled')
          .click();

      } else {
        // Otherwise, just click the OK button
        cy.get(okButtonSelector, { timeout: 3000 })
          .should('not.be.disabled')
          .click();
      }
    });

    cy.wait(1000);

    // Construct the selector for the second table value based on the current row index (column index remains 3)
    const secondTableValueSelector = `[row-index="${rowIndex}"] > [aria-colindex="3"]`;

    // Select the current value in the table (scrolling to ensure visibility)
    cy.get(secondTableValueSelector, { timeout: 3000 })
      .scrollIntoView()
      .click({force: true});

    // Check if the text is different from "Not Exempt"
    isNotExempt(rowIndex).then(notExempt => {
      if (notExempt) {
        cy.log('Text is different than "Not Exempt". Ending loop.');
      } else {
        // If the text is still "Not Exempt", recurse with the next row index
        performActions(iteration + 1, rowIndex + 1); // Increment the row index
      }
    });
  };

  // Start the recursive process
  performActions();
});

Cypress.Commands.add('checkNamesInTable', (namesToCheck, simplifiedNames) => {
  const checkTable = (name, lastName, nameFound, simplifiedNamesMap) => {
      cy.get('table tbody').then($tbody => {
          if ($tbody.text().match(new RegExp(`\\b${lastName}\\b`, 'i'))) {
              cy.get('table tbody tr').each($row => {
                  const rowText = $row.text();
                  if (rowText.includes(name)) {
                      nameFound = true;
                      cy.wrap($row).should('contain.text', name); // Assert the name is found
                  } else {
                      Object.keys(simplifiedNamesMap).forEach(simplifiedName => {
                          if (rowText.includes(simplifiedNamesMap[simplifiedName])) {
                              nameFound = true;
                              cy.wrap($row).should('contain.text', simplifiedNamesMap[simplifiedName]); // Assert the simplified name is found
                          }
                      });
                  }
              });
          }

          if (!nameFound) {
              // Assuming there's a button to scroll or load more data
              cy.get('button.load-more').click(); // Adjust the selector to match the load more button
              checkTable(name, lastName, nameFound, simplifiedNamesMap); // Recursive call to check the table again after loading more data
          }
      });
  };

  // Visit the page with the table and sort/filter it alphabetically
  cy.visit('your-website-url'); // Adjust the URL accordingly
  cy.get('button.filter-a-to-z').click(); // Adjust the selector to match the filter button

  namesToCheck.forEach(name => {
      const lastName = name.split(' ').slice(-1)[0]; // Extract the last name
      let nameFound = false;
      checkTable(name, lastName, nameFound, simplifiedNames);
  });
});