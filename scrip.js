let toogel = document.querySelector(".icon.list");
let cansel = document.querySelector(".icon.x");
let nav = document.querySelector("nav");
let header = document.querySelector("header");



toogel.onclick = function(){
    header.style.height="100%";
    nav.style.display= "block";
    toogel.style.display="none";
    cansel.style.display= "block";
}
cansel.onclick = function(){
    cansel.style.display = "none";
    toogel.style.display = "block";
    header.style.height = "87.59px";
    nav.style.display = "none";
}