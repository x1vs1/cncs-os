function openLogin(){document.getElementById('loginModal').classList.add('show')}
function closeLogin(){document.getElementById('loginModal').classList.remove('show')}
document.getElementById('loginModal').addEventListener('click',e=>{if(e.target.id==='loginModal') closeLogin()})
