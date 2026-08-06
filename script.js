let password = "love";
let index = 0;
let music = null;
function openGift(){
    let input = document.getElementById("pass").value;
    let error = document.getElementById("error");
    if(input === password){
        document.getElementById("login").style.display="none";
        document.getElementById("photos").style.display="flex";
        if(music === null){
            music = new Audio("Music/music.mp3");
        }
        music.currentTime = 0;
        music.play();
        show();
    }else{
        error.innerHTML="كلمة السر غلط ❌";
    }
}
function show(){
    let slides = document.querySelectorAll(".slide");
    slides.forEach(function(slide){
        slide.style.display="none";
        slide.classList.remove("show");
    });
    slides[index].style.display="block";
    setTimeout(function(){
        slides[index].classList.add("show");
    },50);
    index++;
    if(index >= slides.length){
        setTimeout(function(){
            document.getElementById("photos").innerHTML = `
            <div class="endingText">
            <h1>
            ❤️ ربنا يحفظكم ويخليكم لماما ❤️
            </h1>
            <p>
            الموقع ده اتكود واتصنع مخصوص من عبدالرحمن إلى سيليا وداليدا ❤️
            </p>
            <button onclick="restartGift()">
            إعادة المفاجأة 🔄
            </button>
            </div>
            `;
        },4000);
        return;
    }
    setTimeout(show,4000);
}
function restartGift(){
    if(music){
        music.pause();
        music.currentTime=0;
    }
    index=0;
    document.getElementById("photos").style.display="none";
    document.getElementById("login").style.display="flex";
    document.getElementById("pass").value="";
    document.getElementById("error").innerHTML="";
    document.getElementById("photos").innerHTML = `
    <div class="slide">
    <img src="Images/1.jpeg">
    <h2>كل يوم بشوفك بتكبر وبفرح بيك ❤️</h2>
    </div>
    <div class="slide">
    <img src="Images/2.jpeg">
    <h2>ربنا يحفظك ويخليك دايمًا بخير 🤲</h2>
    </div>
    <div class="slide">
    <img src="Images/3.jpeg">
    <h2>ضحكتك بتفرح قلبنا كل يوم 😊</h2>
    </div>
    <div class="slide">
    <img src="Images/4.jpeg">
    <h2>إنت أجمل هدية ربنا رزقنا بيها ❤️</h2>
    </div>
    `;
}