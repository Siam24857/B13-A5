const users = document.getElementById('user-bt')
const pass = document.getElementById('pass-bt')

document.getElementById('log-btn').addEventListener(
     "click", bntnon = () => {

          console.log("ok")
       if(users.value === 'admin' && pass.value === 'admin123' ){
           
           window.location.href = "home.html"
         }
         else{
          alert("wrong")
         }
     }
)



 
 