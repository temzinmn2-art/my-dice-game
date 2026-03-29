// Тоглогчийн ээлжийг хадгалах хувьсагч
var activePlayer = 0;
// Тоглоом дууссан эсэхийг хадгалах хувьсагч
var IsNewGame;
// Тоглогчдын цуглуулсан оноог хадгалах хувьсагч
var scores = [0, 0];
//Тоглогчийн ээлжинд цуглуулж байгаа оноог хадгалах хувьсагч
var roundScore = 0;

var diceDom = document.querySelector(".dice");
initGame();

function initGame() {

  IsNewGame = true;

  activePlayer = 0;

  scores = [0, 0];

  roundScore = 0;

  document.getElementById("score-0").textContent = "0";
  document.getElementById("score-1").textContent = "0";
  document.getElementById("current-0").textContent = "0";
  document.getElementById("current-1").textContent = "0";

  document.getElementById("name-0").textContent = "Player 1";
  document.getElementById("name-1").textContent = "Player 2";

  document.querySelector(".player-0-panel").classList.remove("winner");
  document.querySelector(".player-1-panel").classList.remove("winner");

  document.querySelector(".player-0-panel").classList.remove("active");
  document.querySelector(".player-1-panel").classList.remove("active");

  document.querySelector(".player-0-panel").classList.add("active");

  diceDom.style.display = "none";
}

// Шоог шидэх эвент листенер
document.querySelector(".btn-roll").addEventListener("click", function (){
    if (IsNewGame === true) {
        // Шооны талаархи мэдээллийг хадгалах хувьсагч
        var diceNumber = Math.floor(Math.random() * 6) + 1;
        diceDom.style.display = "block";
        diceDom.src="dice-" + diceNumber + ".png";

        //буусан тоо 1ээс ялгаатай бол идэвхтэй тоглогчийн ээлжийн оноог нэмэгдүүлнэ
        if (diceNumber !== 1) {
            roundScore += diceNumber;
            document.getElementById("current-" + activePlayer).textContent = roundScore;
        }

        //буусан тоо 1-тэй тэнцүү бол тоглогчийн ээлж дуусна
        else{
            switchTOnextPlayer();   
        }
    }
    else{
        alert("Тоглоом дууссан байна. NEW GAME товчийг дарж шинээр эхлэнэ үү.");
    }
});


document.querySelector(".btn-hold").addEventListener("click", function () {
    if (IsNewGame === true) {
        //Уг тоглогчийн цуглуулсан оноог глобал онооны хувьсагчид нэмнэ
        scores[activePlayer] += roundScore;
        document.getElementById("score-" + activePlayer).textContent = scores[activePlayer];

        if (scores[activePlayer] >= 15) {
            IsNewGame = false;
            document.getElementById("name-" + activePlayer).textContent = "WINNER!";
            document.querySelector(".player-" + activePlayer + "-panel").classList.add("WINNER!!!");
        }
        else{
            switchTOnextPlayer();
        }
    }
    else{
        alert("Тоглоом дууссан байна. NEW GAME товчийг дарж шинээр эхлэнэ үү.");
    }
});

function switchTOnextPlayer() {
    roundScore = 0;
    document.getElementById("current-" + activePlayer).textContent = 0;
    activePlayer === 0 ? (activePlayer = 1) : (activePlayer = 0);
    document.querySelector(".player-0-panel").classList.toggle("active");
    document.querySelector(".player-1-panel").classList.toggle("active");
    diceDom.style.display = "none";
}

document.querySelector(".btn-new").addEventListener("click", initGame);