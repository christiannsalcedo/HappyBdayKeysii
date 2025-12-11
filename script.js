document.addEventListener("DOMContentLoaded", () => {
    const stages = document.querySelectorAll(".stage");
    const startBtn = document.getElementById("start-btn");
    const nextBtns = document.querySelectorAll(".next-btn");
    const finalSurpriseBtn = document.getElementById("final-surprise-btn");

    // Stage 1 -> Stage 2
    startBtn.addEventListener("click", () => {
        showStage(1);
    });

    // Stages 2-5 -> next stage
    nextBtns.forEach((btn, i) => {
        btn.addEventListener("click", () => {
            showStage(i + 2);
        });
    });

    // Stage 5 -> Stage 6 (real surprise)
    finalSurpriseBtn.addEventListener("click", () => {
        showStage(5);
        startEffects();
    });

    function showStage(index) {
        stages.forEach(s => s.classList.add("hidden"));
        stages[index].classList.remove("hidden");
    }

    function startEffects() {
        createHearts();
        createSparkles();
        createConfetti();

        // Fade in images sequentially
        const images = document.querySelectorAll(".surprise-img");
        images.forEach((img, i) => {
            setTimeout(() => {
                img.classList.add("visible");
            }, i * 800); // 800ms delay between images
        });

        // Pop-up greeting
        alert("🎉 Happy Birthday, Keysi! 🎁");
    }
});

// HEARTS
function createHearts() {
    for(let i=0;i<15;i++){
        const heart = document.createElement("div");
        heart.className = "heart";
        heart.style.left = Math.random()*window.innerWidth+"px";
        heart.style.fontSize = Math.random()*24+14+"px";
        heart.textContent = "❤️";
        document.body.appendChild(heart);
        setTimeout(()=>heart.remove(), 3000);
    }
}

// SPARKLES
function createSparkles() {
    for(let i=0;i<30;i++){
        const sparkle = document.createElement("div");
        sparkle.className="sparkle";
        sparkle.style.left = Math.random()*window.innerWidth+"px";
        sparkle.style.top = window.innerHeight+"px";
        document.body.appendChild(sparkle);
        setTimeout(()=>sparkle.remove(),3000);
    }
}

// CONFETTI
function createConfetti() {
    const count = 80;
    const colors = ["#ff6b81","#ffd166","#6be7ff","#b983ff","#8ef58e"];
    for(let i=0;i<count;i++){
        const piece=document.createElement("div");
        piece.style.position="fixed";
        piece.style.width="10px";
        piece.style.height="6px";
        piece.style.background=colors[Math.floor(Math.random()*colors.length)];
        piece.style.top="-10px";
        piece.style.left=Math.random()*100+"vw";
        piece.style.opacity="0.9";
        piece.style.borderRadius="2px";
        piece.style.zIndex="9999";
        document.body.appendChild(piece);

        let fall=Math.random()*100+50;
        let duration=Math.random()*2+2;

        piece.animate(
            [
                {transform:`rotate(${Math.random()*360}deg)`, top:"-10px"},
                {transform:`rotate(${Math.random()*360}deg)`, top:fall+"vh"}
            ],
            {duration:duration*1000, easing:"ease-out", iterations:1, fill:"forwards"}
        );

        setTimeout(()=>piece.remove(),duration*1000);
    }
}
