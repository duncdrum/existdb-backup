import { css } from 'lit';

/** Shared styles for backup panel and app shell content */
export const backupPanelStyles = css`
  :host {
    display: block;
    padding: 0;
    margin: 0;
    width: 100%;
    height: 100%;
    font-family: var(--wa-font-sans);
  }

  wa-checkbox {
    display: block;
    padding: 10px 0;
  }

  wa-button {
    margin: 10px 0;
  }

  caption,
  th {
    text-align: left;
  }

  caption {
    font-size: larger;
    font-weight: 500;
    padding: 10px;
    background: var(--wa-color-brand-700, rgb(0, 100, 180));
    color: white;
  }

  th {
    padding: 10px;
    color: var(--wa-color-brand-700, rgb(0, 100, 180));
  }

  tr {
    background: white;
  }

  td {
    padding: 10px;
  }

  td:nth-child(3),
  td:nth-child(4) {
    text-align: center;
  }

  wa-button.disabled {
    color: var(--wa-color-neutral-500);
  }

  a.downloadLink wa-icon {
    color: var(--wa-color-brand-500, rgb(0, 136, 204));
  }

  wa-card {
    width: max-content;
    margin: 50px;
    display: table;
  }

  wa-card::part(header) {
    background: var(--wa-color-brand-700, rgb(0, 100, 180));
    color: white;
  }

  h3 {
    width: 100%;
    text-align: center;
    color: var(--wa-color-neutral-700);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
  }

  h3 wa-icon {
    color: var(--wa-color-warning-500);
  }

  #backdrop wa-dialog::part(panel) {
    background: transparent;
    border: none;
    box-shadow: none;
  }

  wa-spinner {
    width: 50px;
    height: 50px;
  }

  a.downloadLink {
    padding: 0;
    margin: 0;
    text-decoration: none;
  }

  .wrapper {
    padding-bottom: 50px;
  }

  .card-actions {
    padding: 1rem;
  }

  .card-content {
    padding: 0 1rem 1rem;
  }

  table {
    border-collapse: collapse;
    width: 100%;
  }
`;
