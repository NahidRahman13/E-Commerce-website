document.getElementById('contact-form').addEventListener('submit', (event) => {
  event.preventDefault();
  event.target.reset();
  document.getElementById('sent').textContent = 'The form works, but this is a demo shop, so your message was not sent.';
});
