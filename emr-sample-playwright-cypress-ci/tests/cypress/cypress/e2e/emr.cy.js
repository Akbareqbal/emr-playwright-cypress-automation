describe('EMR UI (Cypress) basic flow', () => {
  it('creates a patient and shows in table', () => {
    cy.visit('/');
    cy.contains('Create Patient');
    cy.get('#firstName').type('CY');
    cy.get('#lastName').type('Tester');
    cy.get('#dob').type('1990-12-11');
    cy.get('#insuranceId').type('CY-INS-9');
    cy.get('#createBtn').click();
    cy.get('#refreshBtn').click();
    cy.get('#patientTable').should('contain.text', 'CY Tester');
  });
});
