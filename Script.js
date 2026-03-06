


 let count = 0;

const buttons = document.getElementById('button') .addEventListener("click", ball = () =>{
   
    count++;                 // 1+1+1 করে বাড়বে
    
    

     const bg = document.getElementById('container')
     const mons = document.getElementById('mon')
     if(count % 2 === 0){
          bg.classList.add('rigth')
          mons.style.backgroundColor = 'black'
          
          console.log(count)
        

     }
    else {
         bg.classList.remove('rigth')
         mons.style.backgroundColor = 'white'
         console.log(count)
     }
    

});


 

 
 