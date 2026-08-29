document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');
  const showSignupBtn = document.getElementById('showSignupBtn');
  const showLoginBtn = document.getElementById('showLoginBtn');
  const confirmPass=document.getElementById("confirmPassword")
  const password=document.getElementById("signup-password")
  const msgPass=document.querySelector(".msgPass")
  confirmPass.addEventListener('input',(e)=>{
    let confirmPassValue=e.target.value
    if (confirmPassValue!=password.value) {
        msgPass.textContent="Passwords do not match"
    } else {
        msgPass.textContent=""
    }
  })

  // Toggle Forms
  showSignupBtn.addEventListener('click', () => {
    loginForm.classList.add('hidden');
    signupForm.classList.remove('hidden');
  });

  showLoginBtn.addEventListener('click', () => {
    signupForm.classList.add('hidden');
    loginForm.classList.remove('hidden');
  });
});