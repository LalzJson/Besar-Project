const overlay=document.getElementById("overlay");

const sheet=document.getElementById("sheet");

const title=document.getElementById("sheetTitle");

const text=document.getElementById("sheetText");

const button=document.getElementById("openSurprise");

const specials=document.querySelectorAll(".special");

let current="";

specials.forEach((b)=>{

function tap(e){

e.preventDefault();

if(navigator.vibrate){

navigator.vibrate(35);

}

b.style.animationPlayState="paused";

switch(b.dataset.type){

case"letter":

title.innerHTML="💌 Surat";

text.innerHTML="Aku sudah menulis sesuatu untukmu ❤️";

current="letter.html";

break;

case"gallery":

title.innerHTML="📸 Gallery";

text.innerHTML="Ada kenangan yang ingin kulihat lagi bersamamu.";

current="gallery.html";

break;

case"video":

title.innerHTML="🎥 Video";

text.innerHTML="Aku menyiapkan video spesial buat kamu.";

current="video.html";

break;

case"game":

title.innerHTML="🎮 Mini Game";

text.innerHTML="Main sebentar dulu yaa 😆";

current="game.html";

break;

}

overlay.classList.add("show");

sheet.classList.add("show");

}

b.addEventListener("click",tap);

b.addEventListener("touchstart",tap);

});

button.onclick=()=>{

window.location=current;

}

overlay.onclick=()=>{

overlay.classList.remove("show");

sheet.classList.remove("show");

}

const gallery = document.querySelector(".b4");

if (gallery) {
    gallery.addEventListener("click", () => {
        overlay.classList.add("show");
    });
}