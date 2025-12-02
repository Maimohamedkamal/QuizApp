import { myquiz, quizcontainer, quizdata } from "./index.js"
import {questioncontainer} from "./index.js"

export default class Question{
    constructor(index){
this.index=index
 this. incorrect_answers=quizdata[index].incorrect_answers
 this.correct_answer =quizdata[index].correct_answer
 this.category=quizdata[index].category
 this.question=quizdata[index].question
 this.answerd=false
 this.answers=this.allanswer()
    }

allanswer(){
    return this.incorrect_answers.concat(this.correct_answer).sort()
}

displayquestion(){
questioncontainer.innerHTML=`
<div>
<p>${this.category}</p>
<p>${this.index+1} of ${quizdata.length}</p>
</div>

<p>${this.question}</p>
    <ul>
        ${this.answers.map((choice)=>{
            return`<li>${choice}</li>`
        }).join('')}
    </ul> 


`
questioncontainer.classList.remove('d-none')
questioncontainer.classList.add('d-block')
quizcontainer.classList.add('d-none')
var allchoice=document.querySelectorAll('ul li')

allchoice.forEach((li)=>{
    console.log(li.innerHTML)
    li.addEventListener('click',(e)=>{
console.log(e.target.innerHTML)
if(!this.answerd){
    this.answerd=true

if(e.target.innerHTML==this.correct_answer){
    console.log('yes')
    e.target.classList.add('bg-success')
    myquiz.score++
}else{
    e.target.classList.add('bg-danger')
}
this.waitnext()

}

    })
})
}

getnextquestion(){
    if(this.index+1<quizdata.length){
this.index++

var nextquestion=new  Question(this.index)
nextquestion.displayquestion()
    }else{

        console.log('the end of')
        myquiz.showMessage()
        var trayagain=document.querySelector('.btn')
        trayagain.addEventListener('click',function(){
            window.location.reload()
        })
    }


}

waitnext(){
    setTimeout(()=>{
this.getnextquestion()
    },1000)
}



}