const screen = document.getElementById("screen");
const title = document.getElementById("title");
const subtitle = document.getElementById("subtitle");
const bestText = document.getElementById("best");

let state = "idle";
let startTime = 0;
let timerId = null;
let best = localStorage.getItem("bestReaction");

if (best !== null){
    best = Number(best);
    bestText.textContent = "Рекорд: " + best + " мс";
}

screen.addEventListener("mousedown", function(){
    if (state === "idle"){
        state = "waiting";
        screen.className = "waiting";
        title.textContent = "Жди зелёного...";
        subtitle.textContent = "Не нажимай раньше времени";

        let delay = Math.random() * 3000 + 5000;

        timerId = setTimeout(function () {
            state = "ready";
            screen.className = "ready";
            title.textContent = "ЖМИ!";
            subtitle.textContent = "";
            startTime = Date.now();
        }, delay);
    }

    else if (state === "waiting"){
        clearTimeout(timerId);
        state = "idle"
        screen.className = "idle";
        title.textContent = "Слишком рано!";
        subtitle.textContent = "Кликни, чтобы попробовать снова";
    }

    else if (state === "ready"){
        let reaction = Date.now() - startTime;
        if (best === null || reaction < best){
            best = reaction;
            localStorage.setItem("bestReaction", best);
            bestText.textContent = "Рекорд: " + best + " мс";
        }
        state = "idle";
        screen.className = "idle";
        title.textContent = reaction + " мс";
        subtitle.textContent = "Кликни, чтобы сыграть ещё раз";
    }

});