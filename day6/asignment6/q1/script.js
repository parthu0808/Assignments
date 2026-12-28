const increment = document.getElementById("increment");
const deccrement = document.getElementById("decrement");
const reset = document.getElementById("reset");
const counter = document.getElementById("counter");


let count = 0;

increment.addEventListener("click",()=>{

    count++;
    counter.textContent = count;
    if(count > 0){
        counter.style.color="green";

    }else if(count<0){
        counter.style.color="red";
    }else{
        counter.style.color="black";
    }


   


});

decrement.addEventListener("click",()=>{
     count--;
     counter.textContent = count;    
 if(count > 0){
        counter.style.color="green";

    }else if(count<0){
        counter.style.color="red";
    }else{
        counter.style.color="black";
    }


});


reset.addEventListener("click",()=>{

    count = 0;
    counter.textContent = count;
 if(count > 0){
        counter.style.color="green";

    }else if(count<0){
        counter.style.color="red";
    }else{
        counter.style.color="black";
    }



});




