import '../../../src/existdb-backup-app.js';

Cypress.Commands.add('mount', (html) => {
  return cy.get('#root').then(($root) => {
    $root.html(html);
  });
});
