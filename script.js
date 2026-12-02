const form = document.getElementById('userForm');
const submitBtn = document.getElementById('submitBtn');

form.addEventListener('submit', function(e) {
  e.preventDefault();
  let isValid = true;
  const inputs = form.querySelectorAll('input[required]');
  
  inputs.forEach(input => {
    const errorSpan = input.parentElement.querySelector('.error-msg');
    const group = input.parentElement;
    errorSpan.textContent = "";
    input.style.borderColor = "#333";
    group.classList.remove('shake');

    if (input.value.trim() === "") {
      errorSpan.textContent = `${input.name} is required`;
      input.style.borderColor = "#ff4d4d";
      group.classList.add('shake');
      isValid = false;
    } else if (input.id === "pincode" && !/^[0-9]{5,6}$/.test(input.value)) {
      errorSpan.textContent = "Pincode must be 5 or 6 digits";
      input.style.borderColor = "#ff4d4d";
      group.classList.add('shake');
      isValid = false;
    }
  });

  if (isValid) {
    submitBtn.classList.add('loading');
    submitBtn.textContent = "Submitting...";

    setTimeout(() => {
      submitBtn.classList.remove('loading');
      submitBtn.classList.add('success');
      submitBtn.textContent = "✓ Submitted!";
      document.getElementById('success-msg').textContent = "✓ Form Submitted Successfully!";

      setTimeout(() => {
        submitBtn.classList.remove('success');
        submitBtn.textContent = "Submit Form";
        document.getElementById('success-msg').textContent = "";
        form.reset();
      }, 2000);
    }, 1500);
  }
});