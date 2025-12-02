import { questioncontainer } from "./index.js"

 export default class Quiz{
    constructor(category,level,number){
        this.category=category
        this.level=level
        this.number=number
        this.score=0
    }

   async getQuiz(){
    var quiz=await fetch(`https://opentdb.com/api.php?amount=${this.number}&category=${this.category}&difficulty=${this.level}`)
    var quizArray=await quiz.json()
    return quizArray.results
    
    }

    showMessage(){
        var Message=this.number==this.score?`
        <div'>
       <p >very good ..........    your score ${this.score} of ${this.number}`
       :`nice try .......... your score ${this.score} of ${this.number} </p> 
       <button class='btn btn-light'>tray again</button> 
       </div>`
        questioncontainer.innerHTML=``
        questioncontainer.innerHTML=Message
    }
}