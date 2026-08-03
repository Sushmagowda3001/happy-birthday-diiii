setTimeout(function () {

    document.getElementById("loading").style.display = "none";
    document.getElementById("main").style.display = "flex";

    confetti({
        particleCount: 250,
        spread: 180,
        origin: { y: 0.6 }
    });

}, 4000);
const photos = [
    "images/photo1.jpeg",
    "images/photo2.jpeg",
    "images/photo3.jpeg",
    "images/photo4.jpeg",
    "images/photo5.jpeg",
    "images/photo6.jpeg",
    "images/photo7.jpeg",
    "images/photo8.jpeg"
];

let current = 0;
const img = document.getElementById("slideshow");

setInterval(() => {
    img.style.opacity = 0;

    setTimeout(() => {
        current = (current + 1) % photos.length;
        img.src = photos[current];
        img.style.opacity = 1;
    }, 500);

}, 3000);
function createHeart() {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (4 + Math.random() * 4) + "s";

    document.querySelector(".hearts").appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);
}

setInterval(createHeart, 400);
function createBalloon(){

    const balloon=document.createElement("div");

    balloon.className="balloon";

    const colors=["🎈","🎉","🎊"];

    balloon.innerHTML=colors[Math.floor(Math.random()*colors.length)];

    balloon.style.left=Math.random()*100+"vw";

    balloon.style.animationDuration=(6+Math.random()*4)+"s";

    document.querySelector(".balloons").appendChild(balloon);

    setTimeout(()=>{
        balloon.remove();
    },10000);
}

setInterval(createBalloon,1200);
document.getElementById("giftBtn").addEventListener("click", function(){

    document.getElementById("giftMessage").style.display = "block";

    confetti({
        particleCount:300,
        spread:180
    });

});
