const galleryBtn = document.querySelector(".b4");

if(galleryBtn){
    galleryBtn.addEventListener("click",()=>{
        document
            .getElementById("galleryOverlay")
            .classList.add("show");
    });
}