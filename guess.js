const readline = require("readline");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

let answer = Math.floor(Math.random() * 100) + 1;

let times = 0;

function ask() {
    times++;

    rl.question("猜一个 1-100 的数字：", function(guessstr){
        let guess = Number(guessstr);

        if(guess === answer){
            console.log("猜对了！答案是 " + answer + ",你一共猜了" + times + "次！");
            rl.close();
        }else if(guess > answer){
            console.log("太大了，再试一次");
            ask();
        }else{
            console.log("太小了，再试一次");
            ask();
        }
    })
}

ask();
