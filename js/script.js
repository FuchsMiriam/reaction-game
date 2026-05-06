let startTime;

function moveCircle() {
  circleMovement.style.left = `${Math.random() * (window.innerWidth - 50)}px`;
  circleMovement.style.top = `${Math.random() * (window.innerHeight - 150)}px`;
  circleMovement.style.background = `hsl(${Math.random() * 360}, 100%, 60%)`;
  startTime = Date.now();
}

function measureTime(){
    let reactionTime = Date.now() - startTime;
    message.innerHTML = `Reaction time: ${reactionTime / 1000} s`;
    moveCircle();
}