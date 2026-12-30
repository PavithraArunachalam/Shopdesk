const login = (email, password) => {
  cy.visit('/#/login');
  cy.get('#email').type(email);
  cy.get('#password').type(password);
  cy.get('[data-testid="login-button"]').click();
  cy.get('[data-testid="current-user"]').should('be.visible');
};

describe('Orders and roles', () => {
  it('admin sees the order list', () => {
    login('admin@shopdesk.test', 'Admin123!');
    cy.get('[data-testid="nav-orders"]').click();
    cy.get('[data-testid="order-row"]').should('have.length.greaterThan', 0);
  });

  it('dashboard shows the key figures', () => {
    login('admin@shopdesk.test', 'Admin123!');
    cy.get('[data-testid="nav-dashboard"]').click();
    cy.get('[data-testid="kpi-revenue"]').should('contain', '$');
  });

  it('viewer cannot open the Users page', () => {
    login('viewer@shopdesk.test', 'Viewer123!');
    cy.get('[data-testid="nav-users"]').should('not.exist');
    cy.visit('/#/users');
    cy.get('[data-testid="forbidden"]').should('be.visible');
  });
});
