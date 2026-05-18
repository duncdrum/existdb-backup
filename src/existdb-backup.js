import { LitElement, html } from 'lit';
import '@awesome.me/webawesome/dist/components/button/button.js';
import '@awesome.me/webawesome/dist/components/card/card.js';
import '@awesome.me/webawesome/dist/components/checkbox/checkbox.js';
import '@awesome.me/webawesome/dist/components/dialog/dialog.js';
import '@awesome.me/webawesome/dist/components/icon/icon.js';
import '@awesome.me/webawesome/dist/components/spinner/spinner.js';
import { setBasePath } from '@awesome.me/webawesome/dist/webawesome.js';
import { backupPanelStyles } from './existdb-backup-styles.js';

const waBasePath =
  import.meta.url.includes('/src/') || import.meta.url.includes('/test/')
    ? '/node_modules/@awesome.me/webawesome/dist/'
    : 'resources/scripts/@awesome.me/webawesome/dist/';
setBasePath(waBasePath);

function backupApiUrl(action) {
  const url = new URL('modules/backup.xql', window.location.href);
  if (action) {
    url.searchParams.set('action', action);
  }
  return url;
}

function normalizeBackups(data) {
  if (!data) return [];
  if (Array.isArray(data)) {
    return data.flat().filter((row) => row && typeof row === 'object' && row.name);
  }
  return [];
}

export class ExistdbBackup extends LitElement {
  static properties = {
    backups: { type: Array },
    _busy: { state: true }
  };

  static styles = backupPanelStyles;

  constructor() {
    super();
    this.backups = [];
    this._busy = false;
  }

  connectedCallback() {
    super.connectedCallback();
    this._loadBackups();
  }

  async _loadBackups() {
    try {
      const response = await fetch(backupApiUrl(), {
        method: 'GET',
        credentials: 'include',
        headers: { Accept: 'application/json' }
      });
      if (!response.ok) {
        throw new Error(`Failed to load backups (${response.status})`);
      }
      this.backups = normalizeBackups(await response.json());
    } catch (err) {
      console.error('loadBackups failed:', err);
      this.backups = [];
    }
  }

  static isDownloadable(name) {
    return name.endsWith('.zip');
  }

  static getDownloadHref(name) {
    const url = backupApiUrl('retrieve');
    url.searchParams.set('archive', name);
    return url.href;
  }

  _serializeForm() {
    const form = this.renderRoot.querySelector('#backupForm');
    const data = {};
    if (!form) return data;
    for (const field of form.querySelectorAll('[name]')) {
      if (field.name && field.checked) {
        data[field.name] = field.value || 'on';
      }
    }
    return data;
  }

  async _trigger() {
    const url = backupApiUrl('trigger');
    const params = this._serializeForm();
    const body = new URLSearchParams(params);

    this._busy = true;
    try {
      const response = await fetch(url, {
        method: 'POST',
        credentials: 'include',
        headers: { Accept: 'application/json' },
        body
      });
      if (!response.ok) {
        throw new Error(`Backup trigger failed (${response.status})`);
      }
      await response.json().catch(() => ({}));
      await this._loadBackups();
    } catch (err) {
      console.error('trigger backup failed:', err);
    } finally {
      this._busy = false;
    }
  }

  _onBackdropRequestClose(event) {
    if (this._busy) {
      event.preventDefault();
    }
  }

  render() {
    return html`
      <wa-dialog
        id="backdrop"
        label="Working"
        ?open=${this._busy}
        @wa-request-close=${this._onBackdropRequestClose}
      >
        <wa-spinner></wa-spinner>
      </wa-dialog>

      <div class="wrapper">
        <wa-card>
          <div slot="header">Backups</div>
          <div class="card-actions">
            <form id="backupForm" @submit=${(e) => e.preventDefault()}>
              <wa-checkbox name="zip" value="on">
                zip (Don't use for database with more than 4gb)
              </wa-checkbox>
              <wa-checkbox name="inc" value="on">incremental</wa-checkbox>
              <wa-button variant="brand" @click=${this._trigger}>trigger backup</wa-button>
            </form>
            <h3>
              <wa-icon name="exclamation-triangle"></wa-icon>
              For security reasons only zipped backups can be downloaded
            </h3>
          </div>

          <div class="card-content">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Created</th>
                  <th>Incremental</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                ${normalizeBackups(this.backups).map(
                  (item) => html`
                    <tr>
                      <td>${item.name}</td>
                      <td>${item.created}</td>
                      <td>${item.incremental}</td>
                      <td>
                        ${ExistdbBackup.isDownloadable(item.name)
                          ? html`
                              <a
                                class="downloadLink"
                                href=${ExistdbBackup.getDownloadHref(item.name)}
                                tabindex="-1"
                              >
                                <wa-button appearance="plain" label="Download">
                                  <wa-icon name="download" label="Download"></wa-icon>
                                </wa-button>
                              </a>
                            `
                          : html`
                              <wa-button
                                class="disabled"
                                appearance="plain"
                                label="Download unavailable"
                                disabled
                              >
                                <wa-icon name="download"></wa-icon>
                              </wa-button>
                            `}
                      </td>
                    </tr>
                  `
                )}
              </tbody>
            </table>
          </div>
        </wa-card>
      </div>
    `;
  }
}

customElements.define('existdb-backup', ExistdbBackup);
