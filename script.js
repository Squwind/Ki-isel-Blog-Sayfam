let message = false;
if (localStorage.getItem('message')) {
    message = true;
}
messageCheck();
function submitAccept() {
    let isim = document.getElementById("form-name").value;
    let mail = document.getElementById("form-mail").value;
    let mesaj = document.getElementById("form-message").value;
    if (isim != "" && mail != "" && mesaj != "") {
        message = true;
        localStorage.setItem('message', "true");
    }
}
function messageCheck() {
    if (message) {
        document.addEventListener("DOMContentLoaded", function () {
            setTimeout(function () {
                document.getElementById("succMess").style.right = "0";
            }, 200)

            setTimeout(function () {
                document.getElementById("succMess").style.right = "-800px";
            }, 5000)
        })
        localStorage.removeItem("message");
    }
}

// header elementini alın
let header = document.querySelector("header");
let viewportWidth = window.innerWidth;
let viewportHeight = window.innerHeight;
let aboutMe = document.querySelector("#about-me");
let portfolio = document.querySelector("#portfolio");
let contact = document.querySelector("#contact");

// ekran yüksekliği değişikliğini algılayıp değeri tekrar düzenler
window.addEventListener("resize", function () {
    viewportHeight = window.innerHeight;
})

// Scroll olayını dinleyin
window.addEventListener("scroll", function () {
    if (window.pageYOffset < viewportHeight) {
        // 1000 pikselden az scroll yapıldıysa headerı açık şekilde gösterin
        header.style.backgroundColor = "transparent";
        header.style.position = "absolute";
    } else {
        // 1000 pikselden fazla scroll yapıldıysa headerı kapalı şekilde gösterin
        header.style.backgroundColor = "#00000080";
        header.style.position = "fixed";
        header.style.top = "0";
    }
    if (window.pageYOffset < viewportHeight / 6) {
        // 1000 pikselden az scroll yapıldıysa headerı açık şekilde gösterin
    } else {
        // 1000 pikselden fazla scroll yapıldıysa headerı kapalı şekilde gösterin
        portfolio.style.opacity = "100%";
        portfolio.style.paddingTop = "48px";
    }
});

//     let aboutParagraph = document.querySelector("#about-me p");
//     let buttonMore = document.querySelector("#about-me button");
//     let isMore = false;
//     let paragraphHeight = aboutParagraph.clientHeight.toString();

// function textMore() {
//     if (isMore) {
//         aboutParagraph.style.height = paragraphHeight/2 + "px";
//         buttonMore.innerText = "DAHA FAZLA GÖSTER";
//         isMore = false;
//     }
//     else{
//         aboutParagraph.style.height = paragraphHeight + "px";
//         buttonMore.innerText = "DAHA AZ GÖSTER";
//         isMore = true;
//     }
// }

// let isActive = false;
// let menuButton = document.getElementById("menuButton");
// let menuIcon = document.getElementById("menuIcon");
// function menuSwitch() {
//     if (isActive) {
//         isActive = false;
//         menuIcon.classList.remove("bi-list-nested")
//         menuIcon.classList.add("bi-list");
//     }
//     else {
//         isActive = true;
//         menuIcon.classList.remove("bi-list")
//         menuIcon.classList.add("bi-list-nested");
//     }
// }

// localStorage.setItem('myVariable', x);
// var myVar = localStorage.getItem('myVariable');
// myDiv.classList.add("myClass");
// myDiv.classList.remove("myClass");

// ---------------------------------------------------------------------- //

var playerScore = 0;
var computerScore = 0;
let isShow = false;
let gameCont = document.getElementById("gameCont");
let main_menu = document.getElementById("main-menu");

function startGame() {
    if (isShow) {
        gameCont.style.display = "none";
        isShow = false;
    }
    else {
        gameCont.style.display = "flex";
        isShow = true;
    }
}

function play_game() {
    main_menu.style.display = "none";
}

function play(userChoice) {
    var choices = ["taş", "kağıt", "makas"];
    var computerChoice = choices[Math.floor(Math.random() * choices.length)];

    var result = determineResult(userChoice, computerChoice);
    var resultText = "<strong>Sen:</strong> " + userChoice + " - <strong>Bilgisayar:</strong> " + computerChoice + "<br>";
    if (result === "win") {
        resultText += "Kazandın!";
        playerScore++;
    } else if (result === "lose") {
        resultText += "Kaybettin!";
        computerScore++;
    } else {
        resultText += "Berabere!";
    }

    document.getElementById("result").innerHTML = resultText;
    document.querySelector(".player-score").textContent = playerScore;
    document.querySelector(".computer-score").textContent = computerScore;
}

function determineResult(userChoice, computerChoice) {
    if (userChoice === computerChoice) {
        return "tie";
    } else if (
        (userChoice === "taş" && computerChoice === "makas") ||
        (userChoice === "kağıt" && computerChoice === "taş") ||
        (userChoice === "makas" && computerChoice === "kağıt")
    ) {
        return "win";
    } else {
        return "lose";
    }
}