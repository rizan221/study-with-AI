// ===============================
// AI Study App
// script.js
// ===============================

document.addEventListener("DOMContentLoaded", () => {

    console.log("AI Study App Loaded Successfully");

    showWelcomeMessage();

    animateCards();

});

// ===============================
// Welcome Message
// ===============================

function showWelcomeMessage(){

    setTimeout(() => {

        showToast("💜 Welcome to AI Study Assistant!");

    },500);

}

// ===============================
// Get Started Button
// ===============================

const startButton = document.querySelector(".start-btn");

if(startButton){

    startButton.addEventListener("click",()=>{

        document.querySelector(".features").scrollIntoView({

            behavior:"smooth"

        });

    });

}

// ===============================
// Feature Cards
// ===============================

const cards = document.querySelectorAll(".card");

cards.forEach(card=>{

    card.addEventListener("click",()=>{

        const title = card.querySelector("h3").innerText;

        showToast(title + " feature will be available soon.");

    });

});

// ===============================
// Card Animation
// ===============================

function animateCards(){

    const observer = new IntersectionObserver((entries)=>{

        entries.forEach(entry=>{

            if(entry.isIntersecting){

                entry.target.style.opacity="1";

                entry.target.style.transform="translateY(0px)";

            }

        });

    });

    cards.forEach(card=>{

        card.style.opacity="0";

        card.style.transform="translateY(50px)";

        card.style.transition="0.6s";

        observer.observe(card);

    });

}

// ===============================
// Toast Notification
// ===============================

function showToast(message){

    const toast=document.createElement("div");

    toast.innerText=message;

    toast.style.position="fixed";
    toast.style.bottom="30px";
    toast.style.right="30px";
    toast.style.background="#7b2cbf";
    toast.style.color="white";
    toast.style.padding="15px 25px";
    toast.style.borderRadius="10px";
    toast.style.boxShadow="0 10px 25px rgba(0,0,0,.3)";
    toast.style.fontWeight="500";
    toast.style.zIndex="9999";
    toast.style.opacity="0";
    toast.style.transition=".4s";

    document.body.appendChild(toast);

    setTimeout(()=>{

        toast.style.opacity="1";

    },100);

    setTimeout(()=>{

        toast.style.opacity="0";

        setTimeout(()=>{

            toast.remove();

        },400);

    },3000);

}