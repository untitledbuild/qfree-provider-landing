/**
 * Browser-only helper shared by the two lead forms. Validates with the
 * native constraint API, then opens the WhatsApp deep link in a new tab.
 */
type Field = HTMLInputElement | HTMLSelectElement;

function labelFor(el: Field): string {
  const label = el.id ? document.querySelector<HTMLLabelElement>(`label[for="${el.id}"]`) : null;
  return (label?.textContent ?? el.name).trim().toLowerCase();
}

function messageFor(el: Field | null): string {
  if (!el) return 'Please check the form and try again.';
  if (el.name === 'mobile') return 'Enter a 10‑digit Indian mobile number, without the country code.';
  if (el.validity.valueMissing) return `Please fill in your ${labelFor(el)}.`;
  return el.validationMessage || 'Please check the form and try again.';
}

export function wireForm(form: HTMLFormElement, buildUrl: (data: FormData) => string): void {
  const error = form.querySelector<HTMLElement>('[data-form-error]');
  const status = form.querySelector<HTMLElement>('[data-form-status]');

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    form.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));

    if (!form.checkValidity()) {
      const first = form.querySelector<Field>(':invalid');
      first?.setAttribute('aria-invalid', 'true');
      if (error) {
        error.textContent = messageFor(first);
        error.hidden = false;
      }
      first?.focus();
      return;
    }
    if (error) error.hidden = true;

    const url = buildUrl(new FormData(form));
    // window.open returns null when the tab was blocked (and always with the
    // "noopener" feature, so sever the opener manually instead).
    const opened = window.open(url, '_blank');
    if (opened) opened.opener = null;

    if (status) {
      status.replaceChildren();
      status.append('Opening WhatsApp with your details. If nothing happened, ');
      const link = document.createElement('a');
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener';
      link.className = 'font-semibold underline underline-offset-2';
      link.textContent = 'tap here';
      status.append(link, '.');
      status.hidden = false;
    }
    if (!opened) window.location.assign(url);
  });
}
