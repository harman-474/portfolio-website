const button = document.getElementById("contactBtn");
const message = document.getElementById("message");
let isvisible = false;
button.addEventListener("click",function(){
    if(isvisible === false){
            message.textContent = "Thanks for visiting my portfolio!";
            message.style.color = "navy";
            message.style.fontSize = "24px";
            isvisible = true;
        }
    else{
        message.textContent = "";
        isvisible = false;
    }

});
