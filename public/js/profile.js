const profileIcon=document.querySelector('.profile-icon')
const profile=document.querySelector('.profile-card')
const posts=document.querySelector('#posts')
const myPosts=document.querySelector('.myPosts')
const editform=document.querySelector(".editForm")
const backBtn=document.querySelector(".backBtn")
const postform=document.querySelector(".postForm")
profileIcon.addEventListener('click',()=>{
    posts.classList.add("hidden")
    profile.classList.remove("hidden")
    myPosts.classList.remove('hidden')
    backBtn.classList.remove('hidden')
})
myPosts.addEventListener('click',(e)=>{
    if (e.target.classList.contains("edit-btn")) {
        let target=e.target
        let previousSibling=target.previousElementSibling.innerText
        postform.classList.add("hidden")
        myPosts.classList.add("hidden")
        editform.classList.remove("hidden")
        editform.querySelector('input').value=previousSibling
        let postEditId=target.closest(".post").id
        editform.action=`/${postEditId}/post/edit`
    }
})
backBtn.addEventListener('click',()=>{
    posts.classList.remove("hidden")
    profile.classList.add("hidden")
    myPosts.classList.add('hidden')
    backBtn.classList.add('hidden')
})