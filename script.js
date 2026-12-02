/*
 * Cryonex website configuration
 * Before launch, replace CONTACT_EMAIL and the visible contact placeholders
 * in index.html with the official business contact details.
 */
const CONTACT_EMAIL = "contact.indunilrathnayake@gmail.com"; // Example: hello@yourdomain.com

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.primary-nav');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
    nav.classList.toggle('is-open', !isOpen);
    document.body.classList.toggle('menu-open', !isOpen);
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
      nav.classList.remove('is-open');
      document.body.classList.remove('menu-open');
    });
  });
}

const packageSelect = document.getElementById('package-select');
const detailsField = document.getElementById('project-details');
const form = document.getElementById('project-form');
const feedback = document.getElementById('form-feedback');

function selectPackage(packageName) {
  if (packageSelect) {
    const option = Array.from(packageSelect.options).find((item) => item.text === packageName || item.value === packageName);
    if (option) packageSelect.value = option.value;
  }
  if (detailsField) {
    const existing = detailsField.value.trim();
    const cleanExisting = existing.replace(/^Selected package:.*\n?/im, '').trim();
    detailsField.value = `Selected package: ${packageName}${cleanExisting ? `\n\n${cleanExisting}` : '\n\n'}`;
  }
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  window.setTimeout(() => document.querySelector('[name="name"]')?.focus({ preventScroll: true }), 450);
}

document.querySelectorAll('.package-select').forEach((button) => {
  button.addEventListener('click', () => selectPackage(button.dataset.package));
});

document.querySelectorAll('[data-service]').forEach((link) => {
  link.addEventListener('click', () => {
    const select = document.getElementById('service-select');
    if (select) select.value = link.dataset.service;
  });
});

function buildRequest(data) {
  return [
    'CRYONEX — PROJECT REQUEST',
    '--------------------------',
    `Name: ${data.get('name')}`,
    `Email / WhatsApp: ${data.get('replyTo')}`,
    `Service: ${data.get('service')}`,
    `Package: ${data.get('package') || 'Not selected'}`,
    '',
    'Project details / budget:',
    data.get('details')
  ].join('\n');
}

if (form) {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    feedback.textContent = '';
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const message = buildRequest(data);

    if (CONTACT_EMAIL.trim()) {
      const subject = encodeURIComponent(`Cryonex project inquiry — ${data.get('name')}`);
      const body = encodeURIComponent(message);
      window.location.href = `mailto:${CONTACT_EMAIL.trim()}?subject=${subject}&body=${body}`;
      feedback.textContent = 'Your email app should open with the project request prepared. Review the details and send the email to complete your inquiry.';
      return;
    }

    try {
      await navigator.clipboard.writeText(message);
      feedback.textContent = 'Your project request has been copied. Add the official Cryonex email in script.js to enable direct email handoff, then paste this brief into your email or WhatsApp message.';
    } catch (error) {
      feedback.textContent = 'Your form is ready, but automatic copying is unavailable in this browser. Please copy your details and contact Cryonex directly once the official contact details are added.';
    }
  });
}

const year = document.getElementById('current-year');
if (year) year.textContent = new Date().getFullYear();
