const form = document.getElementById('reg-form');
const statusEl = document.getElementById('status');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = form.elements['name'].value.trim();
  const email = form.elements['email'].value.trim();
  const eventName = form.elements['event'].value;

  if (!name || !email || !eventName) {
    statusEl.textContent = 'Error: please fill in all fields.';
    return;
  }
  if (!email.includes('@')) {
    statusEl.textContent = 'Error: please enter a valid email address.';
    return;
  }

  statusEl.textContent = `Registered ${name} for ${eventName}.`;
  form.reset();
});