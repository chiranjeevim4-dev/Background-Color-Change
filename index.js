var colors=['white','orange','red','pink','yellow','green','violet','purple']
let len=colors.length-1

let buttoncontrol=document.getElementById('btn')
let spancontrol=document.getElementById('color')

buttoncontrol.addEventListener('click',()=>{
     let index=generateRandomIndex()
    //  alert(index)
    document.body.style.backgroundColor=colors[index]
   spancontrol.innerHTML=colors[index]
})


function generateRandomIndex(){
    return Math.trunc( Math.random()*len)
}