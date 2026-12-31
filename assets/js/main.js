// Contact form: show Bootstrap validation, then a toast. Nothing is sent.
document.querySelectorAll('.needs-validation').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const valid = form.checkValidity();
    form.classList.toggle('was-validated', !valid);
    if (valid) {
      form.reset();
      bootstrap.Toast.getOrCreateInstance(document.getElementById('sentToast')).show();
    }
  });
});
