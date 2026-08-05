document.addEventListener("DOMContentLoaded", function () {

    const loader = document.getElementById("loader");
    const startBtn = document.getElementById("startBtn");
    const music = document.getElementById("bgMusic");
    const musicBtn = document.getElementById("musicBtn");
const celebrateBtn = document.getElementById("celebrate");

    let musicPlaying = false;

    musicBtn.textContent = "🎵";

    startBtn.addEventListener("click", function () {

        loader.style.opacity = "0";

        setTimeout(function () {
            loader.style.display = "none";
startHearts();
typeTitle();
startPetals();

startAnimations();
animateMainPhoto();
glowCelebrateButton();
        }, 800);

        music.play()
            .then(function () {
                musicPlaying = true;
                musicBtn.textContent = "🔊";
            })
            .catch(function (error) {
                console.log("Music could not play:", error);
            });

    });

    musicBtn.addEventListener("click", function () {

        if (musicPlaying) {

            music.pause();
            musicPlaying = false;
            musicBtn.textContent = "🎵";

        } else {

            music.play()
                .then(function () {
                    musicPlaying = true;
                    musicBtn.textContent = "🔊";
                })
                .catch(function (error) {
                    console.log("Music could not play:", error);
                });

        }

    });
celebrateBtn.addEventListener("click", function () {

        
createFireworks();
});


});
function startHearts() {

    setInterval(function () {

        const heart = document.createElement("div");

        heart.innerHTML = "❤️";
        heart.className = "heart";

        heart.style.position = "fixed";
        heart.style.left = Math.random() * (window.innerWidth - 30) + "px";
        heart.style.top = window.innerHeight + "px";
        heart.style.fontSize = (20 + Math.random() * 20) + "px";
        heart.style.pointerEvents = "none";
        heart.style.zIndex = "9999";

        document.body.appendChild(heart);

        let position = window.innerHeight;

        const move = setInterval(function () {

            position -= 4;

            heart.style.top = position + "px";
const fadeStart = window.innerHeight / 2;

if (position < fadeStart) {

    heart.style.opacity = position / fadeStart;

}

            if (position < -50) {

                clearInterval(move);
                heart.remove();

            }

        }, 20);

    }, 3000);

}
function startBalloons() {

    const container = document.getElementById("balloons");

    if (!container) {
        return;
    }

    setInterval(function () {

        const balloon = document.createElement("div");
const string = document.createElementNS("http://www.w3.org/2000/svg","svg");

string.setAttribute("width","24");
string.setAttribute("height","70");

string.style.position="absolute";
string.style.left="13px";
string.style.top="65px";

string.innerHTML=`
<path d="M12 0
C4 10 20 20 12 30
C4 40 20 50 12 60
C4 65 12 70 12 70"
stroke="#555"
stroke-width="2"
fill="none"/>
`;
const shine = document.createElement("div");

        const colors = [
            "#ff4f8b",
            "#ff99cc",
            "#87cefa",
            "#ffd700",
            "#98fb98",
            "#ffb6c1"
        ];

        balloon.style.position = "fixed";
        const startX = Math.random() * window.innerWidth;
balloon.style.left = startX + "px";
        balloon.style.bottom = "-100px";
        balloon.style.width = "50px";
        balloon.style.height = "65px";
balloon.style.transform = "rotate(" + (Math.random() * 20 - 10) + "deg)";
        balloon.style.borderRadius = "50%";
        balloon.style.borderBottomLeftRadius = "45%";
balloon.style.borderBottomRightRadius = "45%";
        const balloonColor = colors[Math.floor(Math.random() * colors.length)];

balloon.style.background =
    "radial-gradient(circle at 30% 25%, rgba(255,255,255,.9) 0%, rgba(255,255,255,.35) 18%, " +
    balloonColor +
    " 55%, " +
    balloonColor +
    " 100%)";
        balloon.style.pointerEvents = "none";
        balloon.style.zIndex = "998";
string.style.position = "absolute";
string.style.left = "24px";
string.style.top = "65px";
string.style.width = "2px";
string.style.height = "60px";
string.style.background = "#666";
shine.style.position = "absolute";
shine.style.top = "10px";
shine.style.left = "10px";
shine.style.width = "12px";
shine.style.height = "20px";
shine.style.background = "rgba(255,255,255,0.75)";
shine.style.borderRadius = "50%";
shine.style.transform = "rotate(-25deg)";

balloon.appendChild(shine);
balloon.appendChild(string);
container.appendChild(balloon);

        let position = -100;

const randomOffset = Math.random() * Math.PI * 2;

const animation = setInterval(function () {

    position += 2;

    balloon.style.bottom = position + "px";

    balloon.style.left =
    (startX + Math.sin(position / 40 + randomOffset) * 25) + "px";

    if (position > window.innerHeight + 100) {

        clearInterval(animation);
        balloon.remove();

    }

}, 20);

    }, 2500);

}
function createConfetti() {

    const container = document.getElementById("confetti");

    if (!container) {
        return;
    }

    const colors = [
        "#ff4f8b",
        "#ffd700",
        "#87ceeb",
        "#98fb98",
        "#ffffff",
        "#ffb6c1",
        "#ffa500",
        "#da70d6"
    ];

    for (let i = 0; i < 180; i++) {

        const piece = document.createElement("div");

        piece.style.position = "fixed";
        piece.style.left = Math.random() * window.innerWidth + "px";
        piece.style.top = "-20px";

        piece.style.width = (4 + Math.random() * 6) + "px";
        piece.style.height = (8 + Math.random() * 10) + "px";

        piece.style.background =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.borderRadius = "2px";
        piece.style.pointerEvents = "none";
        piece.style.zIndex = "1000";

        container.appendChild(piece);

        let top = -20;
        let left = parseFloat(piece.style.left);

        const speed = 2 + Math.random() * 4;
        const drift = (Math.random() - 0.5) * 2;

        const animation = setInterval(function () {

            top += speed;
            left += drift;

            piece.style.top = top + "px";
            piece.style.left = left + "px";
            piece.style.transform =
                "rotate(" + (top * 5) + "deg)";

            if (top > window.innerHeight + 20) {

                clearInterval(animation);
                piece.remove();

            }

        }, 20);

    }

}
function createFireworks() {

    const container = document.getElementById("fireworks");

    if (!container) {
        return;
    }

    const colors = [
        "#ff4f8b",
        "#ffd700",
        "#87cefa",
        "#98fb98",
        "#ffffff",
        "#ff69b4",
        "#ffa500",
        "#da70d6"
    ];

    const centerX = Math.random() * (window.innerWidth - 200) + 100;
    const centerY = Math.random() * (window.innerHeight / 2) + 50;

    for (let i = 0; i < 60; i++) {

        const spark = document.createElement("div");

        spark.style.position = "fixed";
        spark.style.width = "6px";
        spark.style.height = "6px";
        spark.style.borderRadius = "50%";
        spark.style.left = centerX + "px";
        spark.style.top = centerY + "px";
        spark.style.pointerEvents = "none";
        spark.style.zIndex = "1001";
        spark.style.background =
            colors[Math.floor(Math.random() * colors.length)];

        container.appendChild(spark);

        const angle = (Math.PI * 2 * i) / 60;
        const distance = 80 + Math.random() * 100;

        let progress = 0;

        const animation = setInterval(function () {

            progress += 4;

            const x = centerX + Math.cos(angle) * progress;
            const y = centerY + Math.sin(angle) * progress;

            spark.style.left = x + "px";
            spark.style.top = y + "px";
            spark.style.opacity = 1 - (progress / distance);

            if (progress >= distance) {

                clearInterval(animation);
                spark.remove();

            }

        }, 20);

    }

}
function startAnimations() {

    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver(function(entries){

        entries.forEach(function(entry){

            if(entry.isIntersecting){

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

            }

        });

    },{

        threshold:0.15

    });

    sections.forEach(function(section){

        section.style.opacity = "0";
        section.style.transform = "translateY(60px)";
        section.style.transition = "all 1s ease";

        observer.observe(section);

    });

}
function animateMainPhoto() {

    const photo = document.querySelector(".mainPhoto");

    if(!photo){
        return;
    }

    setInterval(function(){

        photo.style.transform = "scale(1.03)";

        setTimeout(function(){

            photo.style.transform = "scale(1)";

        },1000);

    },3500);

}
function glowCelebrateButton() {

    const btn = document.getElementById("celebrate");

    if(!btn){
        return;
    }

    setInterval(function(){

        btn.style.boxShadow =
        "0 0 35px rgba(255,79,139,.75)";

        setTimeout(function(){

            btn.style.boxShadow =
            "0 10px 30px rgba(255,79,139,.35)";

        },800);

    },2200);

}
function typeTitle() {

    const title = document.getElementById("typingTitle");

    if (!title) return;

    const text = "My Dear DODO ❤️";

    let i = 0;

    function typing() {

        if (i < text.length) {

            title.innerHTML += text.charAt(i);

            i++;

            setTimeout(typing, 120);

        }

    }

    typing();

}
function startPetals(){

    const container=document.getElementById("petals");

    if(!container) return;

    setInterval(function(){

        const petal=document.createElement("div");

        petal.className="petal";

        petal.innerHTML="🌸";

        petal.style.left=Math.random()*window.innerWidth+"px";

        petal.style.animationDuration=
        (6+Math.random()*4)+"s";

        petal.style.fontSize=
        (18+Math.random()*14)+"px";

        container.appendChild(petal);

        setTimeout(function(){

            petal.remove();

        },10000);

    },900);

}
function showLoveLetter(){

    const letter=document.getElementById("loveLetter");

    letter.classList.add("show");

    setTimeout(function(){

        letter.classList.remove("show");

    },3000);

}