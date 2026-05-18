const backupFixtures = [
  {
    name: 'full-20260101.zip',
    created: '2026-01-01T12:00:00',
    incremental: 'no'
  },
  {
    name: 'full-20260102',
    created: '2026-01-02T12:00:00',
    incremental: 'yes'
  }
];

function resolveFetchUrl(input) {
  if (typeof input === 'string') return input;
  if (input instanceof URL) return input.href;
  if (input instanceof Request) return input.url;
  return String(input?.url ?? input?.href ?? input);
}

function stubBackupFetch(win) {
  cy.stub(win, 'fetch').callsFake((input) => {
    const url = resolveFetchUrl(input);
    if (!url.includes('backup.xql')) {
      return Promise.reject(new Error(`Unexpected fetch URL: ${url}`));
    }
    if (url.includes('action=trigger')) {
      return Promise.resolve(
        new win.Response('{"status":"ok"}', {
          status: 200,
          headers: { 'Content-Type': 'application/json' }
        })
      );
    }
    if (url.includes('action=retrieve')) {
      return Promise.resolve(new win.Response('', { status: 200 }));
    }
    return Promise.resolve(
      new win.Response(JSON.stringify(backupFixtures), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      })
    );
  });
}

describe('existdb-backup smoke', () => {
  beforeEach(() => {
    cy.window().then((win) => {
      if (win.fetch?.restore) {
        win.fetch.restore();
      }
      stubBackupFetch(win);
    });
  });

  it('registers backup custom elements', () => {
    const components = Cypress.env('components') || [];
    expect(components.length).to.be.greaterThan(0);
    components.forEach(({ tag }) => {
      cy.mount(`<${tag}></${tag}>`);
      cy.get(tag).should('exist');
    });
  });

  it('renders backup table rows', () => {
    cy.mount('<existdb-backup></existdb-backup>');
    cy.contains('full-20260101.zip', { timeout: 10000 });
    cy.contains('full-20260102');
    cy.get('a.downloadLink').should('have.length', 1);
  });

  it('renders app shell with header', () => {
    cy.mount('<existdb-backup-app logout="true"></existdb-backup-app>');
    cy.get('existdb-backup-app').shadow().contains('Backup');
    cy.get('existdb-backup-app').shadow().contains('logout');
    cy.get('existdb-backup-app').shadow().find('existdb-backup').should('exist');
  });
});
