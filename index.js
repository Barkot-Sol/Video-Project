const btnEL = document.querySelector(".switch-btn");
const videoEL = document.querySelector(".container");
const preloaderEL = document.querySelector(".preloader");

btnEL.addEventListener("click", function() {
    if(!btnEL.classList.contains("slide")){
        btnEL.classList.add("slide");
        videoEL.pause();
    }
    else{
        btnEL.classList.remove("slide");
        videoEL.play();
    }
})

window.addEventListener("load", function(){
    preloaderEL.classList.add("hide-preloader");
})