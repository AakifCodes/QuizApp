let questions = [
    {
        question: "What is the capital city of France?",
        options: ["Berlin", "Madrid", "Paris", "Rome"],
        correctAnswer: "Paris",
        time: 60,
        marks: 2
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Earth", "Venus", "Mars", "Jupiter"],
        correctAnswer: "Mars",
        time: 60,
        marks: 2
    },
    {
        question: "Who wrote the play 'Romeo and Juliet'?",
        options: ["William Wordsworth", "William Shakespeare", "Jane Austen", "Charles Dickens"],
        correctAnswer: "William Shakespeare",
        time: 60,
        marks: 2
    },
    {
        question: "What is the largest mammal in the world?",
        options: ["African Elephant", "Blue Whale", "Giraffe", "Orca"],
        correctAnswer: "Blue Whale",
        time: 60,
        marks: 2
    },
    {
        question: "Which element has the chemical symbol 'O'?",
        options: ["Osmium", "Oxygen", "Gold", "Zinc"],
        correctAnswer: "Oxygen",
        time: 60,
        marks: 2
    },
    {
        question: "How many continents are there in the world?",
        options: ["5", "6", "7", "8"],
        correctAnswer: "7",
        time: 60,
        marks: 2
    },
    {
        question: "Which year did World War II end?",
        options: ["1942", "1945", "1948", "1950"],
        correctAnswer: "1945",
        time: 60,
        marks: 2
    },
    {
        question: "What is the boiling point of water at sea level?",
        options: ["90°C", "95°C", "100°C", "110°C"],
        correctAnswer: "100°C",
        time: 60,
        marks: 2
    },
    {
        question: "Who is known as the Father of Computers?",
        options: ["Alan Turing", "Charles Babbage", "Bill Gates", "Steve Jobs"],
        correctAnswer: "Charles Babbage",
        time: 60,
        marks: 2
    },
    {
        question: "Which is the smallest prime number?",
        options: ["0", "1", "2", "3"],
        correctAnswer: "2",
        time: 60,
        marks: 2
    }
]

let questionIndex = 0
let totalMarks = 0
let displayQuestion = document.getElementById("displayQuestion")
let displayOptions = document.getElementById("displayOptions")
let currQuesNo = document.getElementById("currQuesNo")
let totalQuesNo = document.getElementById("totalQuesNo")
let timerDisplay = document.getElementById("timerDisplay")
let timer = questions[0].time
let currentQuestion = questions[0]

let checkAnswer = (a, b, questionMarks)=>{
    if (a === b) {
        totalMarks += questionMarks
    }
    console.log("Total Marks: ", totalMarks)
    nextQuestion()
}

let renderQuestion = ()=>{
    currentQuestion = questions[questionIndex]
    timer = currentQuestion.time

    displayQuestion.innerHTML = currentQuestion.question
    currQuesNo.innerHTML = questionIndex + 1
    totalQuesNo.innerHTML = questions.length
    displayOptions.innerHTML = ""

    for(let i = 0; i < currentQuestion.options.length; i++){
        let option = currentQuestion.options[i]
        displayOptions.innerHTML += 
        `<button 
            onclick="checkAnswer('${option.replace(/'/g,"\\'")}','${currentQuestion.correctAnswer.replace(/'/g,"\\'")}', ${currentQuestion.marks})"
            style="display:block; margin:10px auto; padding:10px 15px; width:200px; cursor:pointer;"
        >${option}</button>`
    }
}

let nextQuestion = ()=>{
    if(questionIndex < questions.length - 1){
        questionIndex++
        renderQuestion()
    } else {
        displayQuestion.innerHTML = "Quiz Finished!"
        displayOptions.innerHTML = `<h2>Your Score: ${totalMarks}</h2>`
        timerDisplay.innerHTML = ""
    }
}

let prevQuestion = ()=>{
    if(questionIndex > 0){
        questionIndex--
        renderQuestion()
    }
}

const checkTimer = ()=>{
    if(timer === 0){
        nextQuestion()
    } else {
        timer--
        timerDisplay.innerHTML = timer
    }
}

renderQuestion()
setInterval(checkTimer,1000)
