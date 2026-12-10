import React, { Component } from "react";
import Header from "./Header";
import Footer from "./Footer";
import TestQuestion from "./TestQuestion";
import StartQuiz from "./StartQuiz";
import QuizResults from "./QuizResults";
import StartPage from "./StartPage";

export class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isQuizStarted: false,
      questionNumber: 0,
      userAnswers: [],
      showResults: false,
      chooseQuiz: null,
    };
    this.startQuiz = this.startQuiz.bind(this);
    this.nextQuestion = this.nextQuestion.bind(this);
    this.previousQuestion = this.previousQuestion.bind(this);
    this.stopQuiz = this.stopQuiz.bind(this);
    this.tryAgain = this.tryAgain.bind(this);
    this.chooseQuiz = this.chooseQuiz.bind(this);
  }

  startQuiz() {
    this.setState({ isQuizStarted: true });
  }

  nextQuestion() {
    if (this.state.questionNumber < this.quizes[this.state.chooseQuiz].questions.length - 1) {
      this.setState((state) => ({ questionNumber: state.questionNumber + 1 }));
    }
  }

  previousQuestion() {
    if (this.state.questionNumber > 0) {
      this.setState((state) => ({ questionNumber: state.questionNumber - 1 }));
    }
  }

  stopQuiz(answers) {
    this.setState({
      isQuizStarted: false,
      questionNumber: 0,
      userAnswers: [...answers],
      showResults: true,
    });
  }

  tryAgain() {
    this.setState({
      isQuizStarted: false,
      questionNumber: 0,
      userAnswers: [],
      showResults: false,
    });
  }

  chooseQuiz(index) {
    this.setState({
      chooseQuiz: index,
      isQuizStarted: false,
      questionNumber: 0,
      userAnswers: [],
      showResults: false,
    });
  }

  quizes = [
    {
      quizName: "Математика",
      quizDescription: "Перевір базові обчислення у трьох коротких запитаннях.",
      time: 120,
      questions: [
        {
          questionId: 1,
          questionText: "На скільки 12 більше за 2?",
          answers: ["2", "3", "10", "8"],
          correctAnswer: "10",
        },
        {
          questionId: 2,
          questionText: "На скільки 5 більше за 3?",
          answers: ["2", "3", "8", "1"],
          correctAnswer: "2",
        },
        {
          questionId: 3,
          questionText: "На скільки 7 більше за 4?",
          answers: ["3", "4", "11", "1"],
          correctAnswer: "3",
        },
      ],
    },
    {
      quizName: "Логіка",
      quizDescription: "Невеликі задачі на закономірності та уважність.",
      time: 120,
      questions: [
        {
          questionId: 1,
          questionText: "Яке число наступне: 2, 4, 6, ...?",
          answers: ["7", "8", "9", "10"],
          correctAnswer: "8",
        },
        {
          questionId: 2,
          questionText: "Яке число наступне: 1, 3, 5, 7, ...?",
          answers: ["8", "9", "10", "11"],
          correctAnswer: "9",
        },
        {
          questionId: 3,
          questionText: "Що зайве: яблуко, груша, морква, слива?",
          answers: ["Яблуко", "Груша", "Морква", "Слива"],
          correctAnswer: "Морква",
        },
      ],
    },
    {
      quizName: "Робототехніка",
      quizDescription: "Базові поняття про датчики та керування роботами.",
      time: 120,
      questions: [
        {
          questionId: 1,
          questionText: "Який компонент допомагає роботу виміряти відстань?",
          answers: ["Ультразвуковий датчик", "Мотор", "Колесо", "Батарея"],
          correctAnswer: "Ультразвуковий датчик",
        },
        {
          questionId: 2,
          questionText: "Що зазвичай забезпечує робота електроенергією?",
          answers: ["Колесо", "Батарея", "Датчик", "Шестерня"],
          correctAnswer: "Батарея",
        },
        {
          questionId: 3,
          questionText: "Для чого в програмі робота використовують цикл?",
          answers: [
            "Щоб повторювати команди",
            "Щоб вимірювати напругу",
            "Щоб з'єднувати дроти",
            "Щоб заряджати батарею",
          ],
          correctAnswer: "Щоб повторювати команди",
        },
      ],
    },
  ];

  render() {
    const quiz = this.quizes[this.state.chooseQuiz];
    const question = quiz && quiz.questions[this.state.questionNumber];

    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="mx-auto flex w-full max-w-6xl flex-1 items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
          {this.state.chooseQuiz === null ? (
            <StartPage quizes={this.quizes} chooseQuiz={this.chooseQuiz} />
          ) : this.state.isQuizStarted ? (
            <TestQuestion
              questionId={question.questionId}
              questionText={question.questionText}
              answers={question.answers}
              nextQuestion={this.nextQuestion}
              previousQuestion={this.previousQuestion}
              stopQuiz={this.stopQuiz}
              count={quiz.questions.length}
              time={quiz.time}
            />
          ) : this.state.showResults ? (
            <QuizResults
              info={quiz}
              results={this.state.userAnswers}
              tryAgain={this.tryAgain}
              onBack={() => this.chooseQuiz(null)}
            />
          ) : (
            <StartQuiz
              name={quiz.quizName}
              description={quiz.quizDescription}
              time={quiz.time}
              startQuiz={this.startQuiz}
              onBack={() => this.chooseQuiz(null)}
            />
          )}
        </main>
        <Footer />
      </div>
    );
  }
}

export default App;
