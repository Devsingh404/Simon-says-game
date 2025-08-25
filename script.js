let gamestarted = false
let level = 0;
let options = ["blue", "red", "pink", "green"]
let gamearr = [];
let userarr = [];
let lvl = document.querySelector("h3");

document.addEventListener("keypress", function () {
    if (gamestarted === false) {
        gamestarted = true;
        console.log("The game has begun");
        levelupdate()
        userinput()
    }
})

function levelupdate() {
    level++;
    userarr = [];

    lvl.innerText = `Level : ${level}`;

    let random = Math.floor(Math.random() * 4);
    let randombtn = options[random];
    // console.log(randombtn);

    setTimeout(() => {
        flash(randombtn);
    }, 469);

    gamearr.push(randombtn);
    // console.log(gamearr);
}

function flash(randombtn) {
    let btn = document.querySelector(`.${randombtn}`);
    // console.log(btn);
    btn.classList.add("flash")
    // console.log(btn.classList);
    setTimeout(() => {
        btn.classList.remove("flash")
    }, 350)
}

function userinput() {
    let buttons = document.querySelectorAll(".boxes");
    buttons.forEach((butt) => {
        butt.addEventListener("click", () => {
            // console.log(`Button pressed: ${butt.classList[1]}`);
            flash(butt.classList[1]);
            userarr.push(butt.classList[1]);
            // console.log(userarr);
            check();
        })
    });
}

function check() {
    if (userarr[userarr.length - 1] == gamearr[userarr.length - 1]) {
        if (userarr.length == gamearr.length) levelupdate();
    } else {
        lvl.innerHTML = `He He You Lost!! You approached level: ${level}<br>Press any key to try again`;
        reset();
    }
}

function reset() {
    level = 0;
    userarr = [];
    gamearr = [];
    gamestarted=false;

    let body = document.querySelector(".container");
    body.classList.add("over")

    setTimeout(() => {
        body.classList.remove("over")
    }, 200)
}

