let signupBtn=document.querySelector(".signupBtn")
let signinBtn=document.querySelector(".signinBtn")
let signup=document.querySelector(".signup")
let signin=document.querySelector(".signin")
let loginvia=document.querySelector(".loginvia")
let Ephone=document.querySelector(".Ephone")
signupBtn.addEventListener('click',(e)=>{
    e.preventDefault()
    signup.style.display="flex"
    signin.style.display="none"
})
loginvia.addEventListener('click',(e)=>{
    if (Ephone.classList.contains("toggle")) {
            e.target.innerText="login via Phone"
            Ephone.placeholder="USER EMAIL"
            Ephone.type="email"
            Ephone.classList.remove("toggle")
    } else {
            e.target.innerText="login via email"
            Ephone.placeholder="USER PHONE"
            Ephone.type="number"
            Ephone.classList.add("toggle")
    }
    
})