const picker = document.querySelector<HTMLElement>('.picker');
const links = [...document.querySelectorAll<HTMLAnchorElement>('#pages a')];
const names = [...document.querySelectorAll<HTMLElement>('.framework-name')];

function follow(): void {
  const checked = document.querySelector<HTMLInputElement>('#frameworks :checked');
  const label = checked?.closest('label');
  for (const link of links) {
    link.href = `${checked?.value ?? ''}${link.hash}`;
  }
  for (const name of names) {
    name.textContent = label?.textContent ?? '';
  }
  if (picker) {
    picker.dataset.framework = label?.dataset.framework;
  }
}

/** Points the pages at the chosen framework's app. */
export function startFrameworks(): void {
  document.querySelector('#frameworks')?.addEventListener('change', follow);
  // Going back restores the choice without a `change`.
  addEventListener('pageshow', follow);
}
