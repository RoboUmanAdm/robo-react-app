import Header from "./Header";
import Footer from "./Footer";
import TestQuestion from "./TestQuestion";
import StartQuiz from "./StartQuiz";
import React, { Component } from "react";
import QuizResults from "./QuizResults";

export class App extends Component {
  constructor(props){
    super(props);
    this.state = {
      isQuizStarted: false,
      questionNumber: 0,
      userAnswers: [],
      showResults: false,
    };
    this.startQuiz = this.startQuiz.bind(this);
    this.nextQuestion = this.nextQuestion.bind(this);
    this.previousQuestion = this.previousQuestion.bind(this);
    this.stopQuiz = this.stopQuiz.bind(this);
    this.tryAgain = this.tryAgain.bind(this);
  }

  startQuiz(){
    this.setState({
      isQuizStarted: true,
    })
  }

  nextQuestion(){
    if(this.state.questionNumber !== this.quiz1.questions.length - 1){
      this.setState({
        questionNumber: this.state.questionNumber + 1
      });
    }
  }

  previousQuestion(){
    if(this.state.questionNumber > 0){
      this.setState({
        questionNumber: this.state.questionNumber - 1
      });
    }
  }

  stopQuiz(answers){
    this.setState({
      isQuizStarted: false,
      questionNumber: 0,
      userAnswers: answers,
      showResults: true,
    })
  }

  tryAgain(){
    this.setState({
      isQuizStarted: false,
      questionNumber: 0,
      userAnswers: [],
      showResults: false,
    })
  }

  quiz1 = {
    quizName: "MATH test",
    quizDescription: "Test ur MATH knowledge",
    time: 300,
    questions: [
      {
        questionId: 1,
        questionText: "How much 12 greater than 2?",
        answers: ["2","3","10","8"],
        correctAnswer: "10",
      },
      {
        questionId: 2,
        questionText: "How much 5 greater than 3?",
        answers: ["2","3","8","1"],
        correctAnswer: "8",
      },
      {
        questionId: 3,
        questionText: "How much 7 greater than 4?",
        answers: ["3","4","11","1"],
        correctAnswer: "11",
      },
    ],
  }

  render(){
    return (
    <div className="min-h-screen">
      <Header/>
      <main className="flex flex-col justify-center items-center">
        {this.state.isQuizStarted ? (
          <TestQuestion
            questionId={this.quiz1.questions[this.state.questionNumber].questionId}
            questionText={this.quiz1.questions[this.state.questionNumber].questionText}
            answers={this.quiz1.questions[this.state.questionNumber].answers}
            correctAnswer={this.quiz1.questions[this.state.questionNumber].correctAnswer}
            nextQuestion={this.nextQuestion}
            previousQuestion={this.previousQuestion}
            stopQuiz={this.stopQuiz}
            count={this.quiz1.questions.length}
            time={this.quiz1.time}
          />
        ) : this.state.showResults ? (
          <QuizResults
            quizName={this.quiz1.quizName}
            result={this.state.userAnswers.length}
            count={this.quiz1.questions.length}
            tryAgain={this.tryAgain}
          />
        ) : (
          <StartQuiz
            name={this.quiz1.quizName}
            description={this.quiz1.quizDescription}
            startQuiz={this.startQuiz}
          />
        )}    
        
      </main>
      <Footer/>
    </div>
  );
  };
}

export default App;
