const KEY = 'code-legend';

/** Whether the code legend starts open: yes, unless the reader closed it. */
export function legendOpen(): boolean {
  try {
    return localStorage.getItem(KEY) !== 'closed';
  } catch {
    return true;
  }
}

export function saveLegendOpen(open: boolean): void {
  try {
    localStorage.setItem(KEY, open ? 'open' : 'closed');
  } catch {
    // Private mode: the choice lasts this page only.
  }
}
