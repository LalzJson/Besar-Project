const stars=document.querySelector(".stars");

for(let i=0;i<120;i++){

const star=document.createElement("span");

star.className="star";

star.style.left=Math.random()*100+"vw";

star.style.top=Math.random()*100+"vh";

star.style.animationDelay=Math.random()*5+"s";

star.style.animationDuration=

2+Math.random()*4+"s";

star.style.width=

1+Math.random()*3+"px";

star.style.height=

star.style.width;

stars.appendChild(star);

}

const fireflies=document.querySelector(".fireflies");

for(let i=0;i<18;i++){

const fly=document.createElement("div");

fly.className="fly";

fly.style.left=Math.random()*100+"vw";

fly.style.top=Math.random()*100+"vh";

fly.style.animationDelay=Math.random()*8+"s";

fly.style.animationDuration=

8+Math.random()*8+"s";

fireflies.appendChild(fly);

}

const envelope = document.getElementById("envelope");

envelope.addEventListener("click",()=>{

    // vibrasi iPhone / Android
    if(navigator.vibrate){

        navigator.vibrate(20);

    }

    // efek tekan
    envelope.animate([

        {
            transform:"scale(1)"
        },

        {
            transform:"scale(.92)"
        },

        {
            transform:"scale(1.05)"
        },

        {
            transform:"scale(1)"
        }

    ],{

        duration:350,

        easing:"ease-out"

    });

});