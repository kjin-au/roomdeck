/** Show a short confirmation message at the bottom of the screen. */
export function toast(message, { duration = 2600 } = {}) {
  const region = document.getElementById('toasts');
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = message;
  region.append(el);
  setTimeout(() => el.remove(), duration);
}
