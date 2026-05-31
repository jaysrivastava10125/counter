var c=document.querySelector("h2")
let count=0;
var inc=document.querySelector("#btn1")
var des=document.querySelector("#btn2")
var res=document.querySelector("#btn3")

inc.addEventListener("click",function(){
    count++;
    c.innerHTML=count;
})
des.addEventListener("click",function(){
    count--;
    c.innerHTML=count;
})
res.addEventListener("click",function(){
    count=0;
    c.innerHTML=count;
})