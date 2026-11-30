const links = [...document.querySelectorAll<HTMLAnchorElement>('#pages a')];

function follow(): void {
  const checked = document.querySelector<HTMLInputElement>('#frameworks :checked');
  for (const link of links) {
    link.href = `${checked?.value ?? ''}${link.hash}`;
  }
}

/** Points the pages at the chosen framework's app. */
export function startFrameworks(): void {
  document.querySelector('#frameworks')?.addEventListener('change', follow);
  // Going back restores the choice without a `change`.
  addEventListener('pageshow', follow);
}
