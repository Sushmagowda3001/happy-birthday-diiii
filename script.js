setTimeout(function () {

    document.getElementById("loading").style.display = "none";
    document.getElementById("main").style.display = "flex";

    confetti({
        particleCount: 250,
        spread: 180,
        origin: { y: 0.6 }
    });

}, 4000);
