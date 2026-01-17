const quiz = [
 {q:"HTML stands for?", o:["Hyper Text Markup Language","High Tool ML","Hyperlinks"], a:0},
 {q:"CSS is used for?", o:["Logic","Styling","Database"], a:1},
 {q:"JavaScript is?", o:["Markup","Programming","Styling"], a:1},
 {q:"Which tag for link?", o:["<a>","<p>","<h>"], a:0},
 {q:"JS keyword?", o:["def","var","int"], a:1},
 {q:"CSS property for color?", o:["bg","text","color"], a:2},
 {q:"HTML extension?", o:[".js",".css",".html"], a:2},
 {q:"JS runs in?", o:["Browser","Compiler","Server only"], a:0},
 {q:"Which is loop?", o:["if","for","var"], a:1},
 {q:"Frontend language?", o:["Python","HTML","SQL"], a:1}
];

let index = 0, score = 0, time = 15, timer;

const question = document.getElementById("question");
const options = document.getElementById("options");

function loadQuestion(){
    clearInterval(timer);
    time = 15;
    document.getElementById("timer").innerText = "⏱️ " + time;

    timer = setInterval(()=>{
        time--;
        document.getElementById("timer").innerText = "⏱️ " + time;
        if(time === 0) nextQuestion();
    },1000);

    question.innerText = quiz[index].q;
    options.innerHTML = "";

    quiz[index].o.forEach((opt,i)=>{
        const div = document.createElement("div");
        div.className = "option";
        div.innerText = opt;
        div.onclick = ()=>{
            if(i === quiz[index].a) score++;
            nextQuestion();
        };
        options.appendChild(div);
    });
}

function nextQuestion(){
    clearInterval(timer);
    index++;
    if(index < quiz.length){
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult(){
    document.getElementById("quizBox").classList.add("hidden");
    document.getElementById("resultBox").classList.remove("hidden");

    const percent = Math.round((score/quiz.length)*100);
    document.getElementById("scoreText").innerText = `Score: ${score}/${quiz.length}`;
    document.getElementById("percentText").innerText = `Percentage: ${percent}%`;
}

function generateCertificate(){
    const name = document.getElementById("username").value;
    if(name === "") return alert("Enter your name");

    document.getElementById("certificate").classList.remove("hidden");
    document.getElementById("certName").innerText = name;
    document.getElementById("certScore").innerText = `Score: ${score}/${quiz.length}`;
}

function downloadCertificate(){
    const cert = document.getElementById("certificate");
    html2canvas(cert).then(canvas=>{
        const link = document.createElement("a");
        link.download = "Quiz_Certificate.png";
        link.href = canvas.toDataURL();
        link.click();
    });
}

loadQuestion();
