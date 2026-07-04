let nav = document.querySelector(".navbar");
window.onscroll = function(){
     if(document.documentElement.scrollTop > 20){
        nav.classList.remove("header-scrolled");

     }else{
        nav.classList.remove("header-scrolled");
     }
}