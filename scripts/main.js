// Javacode come code here
    document.querySelector("h1").textContent = "DOM Manipulation";

    document.querySelector("#btnClick").addEventListener("click", function(){
      document.getElementById("username").textContent = "Welcome to my page.";
      document.querySelector(".heading").style.color = none;
      document.querySelector(".heading").style.fontSize = "50px";
    })


    document.querySelector("#backcol").addEventListener("click", function(){
      document.getElementById("bkcol").style.backgroundColor = "pink";
    })

  var div = document.getElementById("main");
  var display = 0;

  function hideshow()
  { 
    if(display == 1)
    {
      div.style.display = 'block';
      display = 0;
    }
    else
    {
      div.style.display = 'none';
      display = 1;
    }
  }


  const heads =
  document.querySelectorAll(".head");
  const act4 = document.getElementById("act4");

  let currentIndex = -1;

  act4.addEventListener("click", () => {
  heads.forEach(h => h.classList.remove("active"));

  currentIndex = (currentIndex +1)% heads.length;

  heads[currentIndex].classList.add("active");
});

let count = 0;

document.getElementById("decrease").onclick = function(){
  count-=1;
  document.getElementById("countLabel").innerHTML = count;
}
document.getElementById("increase").onclick = function(){
  count+=1;
  document.getElementById("countLabel").innerHTML = count;
}


let score = 0;
function checkAnswer(button, isCorrect) {
  const buttons = 
  button.parentElement.querySelectorAll("button");

  buttons.forEach(btn => btn.disabled = true);

  if (isCorrect) {
    button.classList.add("correct");
    score++;
  }else{ 
    button.class.List.add("wrong");
  }

  document.getElementById("score").textContent = 'Score:1';
}