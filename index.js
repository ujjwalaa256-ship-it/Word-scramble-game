
const form = document.querySelector("#Puzzle-form")
const input = document.querySelector("#Puzzle-input")
const btn = document.querySelector("#Puzzle-btn")
const shuf = document.querySelector("#shuffle")
const worngAnaswer = document.querySelector("#worng")
const checkAnswer = document.querySelector("#answer")
const guessWord = document.querySelector("#guess")
const Word = document.querySelector("#puzzle")
const RestartGame = document.querySelector("#restart")


// .... array for words and shuffle words....


let currentIndex = 0


let word = ["notebook", "mouse", "switch", "basket", "perfume", "mixer", "box", "frame", "machine", "curtain"]

let shufflword = ["koobetno", "esuom", "hctiws", "teksab", "emurfep", "rexim", "xob", "emarf", "enihcam", "niatruc"]

let ran = Math.floor(Math.random() * shufflword.length)
shuf.textContent = shufflword[ran]



isCorrect = false

form.addEventListener('submit', (e) => {
    e.preventDefault()

    let inputValue = input.value.trim()
    
    if (!inputValue) {
        return
    }



    // ...answer check in input...

    if (word[ran] === inputValue) {
        isCorrect = true
        worngAnaswer.textContent = "Answer correct"
        input.value = ""



    } else {

        worngAnaswer.textContent = "Not corret answer "
        isCorrect = false


    }



});


// ...next btn loogic ...

btn.addEventListener('click', (e) => {

    if (isCorrect) {
        if (currentIndex < shufflword.length - 1) {
            currentIndex++
            ran = Math.floor(Math.random() * shufflword.length)
            worngAnaswer.textContent = ""
            shuf.textContent = shufflword[ran]
            isCorrect = false
            input.focus()
        } else {
            guessWord.classList.add("hidden")

            Word.classList.add("hidden")

            input.classList.add("hidden")

            shuf.classList.add("hidden")

            btn.classList.add("hidden")

            checkAnswer.classList.add("hidden")


            worngAnaswer.textContent = "Game end"


        }

    }
}

);


// ...restat game... 

RestartGame.addEventListener('click', (e) => {

    currentIndex = 0
    worngAnaswer.textContent = ""
    shuf.textContent = shufflword[ran]
    isCorrect = false
    input.value = ""
    guessWord.classList.remove("hidden")

    Word.classList.remove("hidden")

    input.classList.remove("hidden")

    shuf.classList.remove("hidden")

    btn.classList.remove("hidden")

    checkAnswer.classList.remove("hidden")

    

})