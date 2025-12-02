import Question from "./displaydata.js"
import Quiz from "./getdata.js"

export var questioncontainer=document.querySelector('.questioncontainer')
export var quizcontainer=document.querySelector('.quizcontainer')

var selectCategory=document.querySelector('#selectCategory')
var selectLevel=document.querySelector('#selectLevel')
var numberQuestions=document.querySelector('#numberQuestions')
var StartBut=document.querySelector('#StartBut')

console.log(quizcontainer,selectCategory,selectLevel,numberQuestions,StartBut)
export var quizdata=[]
export var myquiz={}
StartBut.addEventListener('click',async function(){
    var category=selectCategory.value
    var level=selectLevel.value
    var number=numberQuestions.value

     myquiz=new Quiz(category,level,number)
    quizdata=await myquiz.getQuiz()
    console.log(quizdata)

    var myquestion=new Question(0)
    myquestion.displayquestion()
})









