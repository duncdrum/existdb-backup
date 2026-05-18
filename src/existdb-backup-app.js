import { LitElement, html, css } from 'lit';
import '@awesome.me/webawesome/dist/components/icon/icon.js';
import './existdb-backup.js';

export class ExistdbBackupApp extends LitElement {
  static styles = css`
    :host {
      display: block;
      padding: 0;
      margin: 0;
      width: 100%;
      height: 100%;
      font-family: var(--wa-font-sans);
    }

    .layout {
      position: absolute;
      inset: 0;
      display: flex;
      flex-direction: column;
      background-color: #eee;
      overflow: hidden;
      box-shadow: 0 0 10px rgba(0, 0, 0, 0.2);
    }

    .app-header {
      flex: 0 0 60px;
      display: flex;
      align-items: center;
      gap: 10px;
      background: rgb(0, 136, 204);
      padding: 0 16px;
      color: white;
    }

    .app-header wa-icon {
      width: 30px;
      height: 30px;
      font-size: 30px;
    }

    .app-header .title {
      flex: 1;
      font-size: 20px;
      font-weight: 400;
    }

    .app-header a {
      color: white;
      font-size: 18px;
      font-weight: 300;
      margin-right: 20px;
      text-decoration: none;
    }

    .main {
      flex: 1;
      overflow: auto;
    }
  `;

  _showLogout() {
    return this.getAttribute('logout') === 'true';
  }

  render() {
    return html`
      <div class="layout">
        <header class="app-header">
          <wa-icon name="arrow-clockwise"></wa-icon>
          <slot name="toggleIcon"></slot>
          <div class="title">Backup</div>
          ${this._showLogout() ? html`<a href="index.html?logout=true">logout</a>` : null}
        </header>
        <main class="main">
          <existdb-backup></existdb-backup>
        </main>
      </div>
    `;
  }
}

customElements.define('existdb-backup-app', ExistdbBackupApp);
