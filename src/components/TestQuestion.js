import React, { Component } from "react";

export class TestQuestion extends Component {
  constructor(props) {
    super(props);
    this.addAnswer = this.addAnswer.bind(this);
    this.state = {
      userAnswers: [],
      time: props.time,
    };
  }

  addAnswer(event) {
    const questionIndex = this.props.questionId - 1;
    const answer = event.target.value;

    this.setState((state) => {
      const userAnswers = [...state.userAnswers];
      userAnswers[questionIndex] = answer;
      return { userAnswers };
    });
  }

  componentDidUpdate(prevProps, prevState) {
    if (this.state.time === 0 && prevState.time > 0) {
      this.props.stopQuiz(this.state.userAnswers);
    }
  }

  componentDidMount() {
    this.intervalId = setInterval(() => {
      this.setState((state) => ({
        time: Math.max(0, state.time - 1),
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.intervalId);
  }

  render() {
    const answeredCount = this.state.userAnswers.filter(Boolean).length;
    const minutes = Math.floor(this.state.time / 60).toString().padStart(2, "0");
    const seconds = (this.state.time % 60).toString().padStart(2, "0");
    const selectedAnswer = this.state.userAnswers[this.props.questionId - 1];

    return (
      <section
        className="w-full max-w-3xl rounded-3xl border border-white/70 bg-white p-5 shadow-xl shadow-slate-900/10 sm:p-8"
        aria-labelledby={`question-title-${this.props.questionId}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="rounded-full bg-indigo-100 px-4 py-2 text-sm font-bold text-indigo-700">
            Запитання {this.props.questionId} з {this.props.count}
          </span>
          <span
            className={`rounded-full px-4 py-2 text-sm font-bold ${
              this.state.time <= 30 ? "bg-rose-100 text-rose-700" : "bg-slate-100 text-slate-700"
            }`}
            aria-live="polite"
          >
            Час: {minutes}:{seconds}
          </span>
        </div>

        <div className="mt-6 h-2 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-indigo-600 transition-all duration-300"
            style={{ width: `${(answeredCount / this.props.count) * 100}%` }}
          />
        </div>
        <p className="mt-2 text-right text-xs font-medium text-slate-500">
          Відповіді: {answeredCount}/{this.props.count}
        </p>

        <h2
          className="mt-7 text-2xl font-black leading-snug text-slate-900 sm:text-3xl"
          id={`question-title-${this.props.questionId}`}
        >
          {this.props.questionText}
        </h2>

        <fieldset className="mt-6 space-y-3">
          <legend className="mb-3 text-sm font-semibold text-slate-500">Обери одну відповідь</legend>
          {this.props.answers.map((answer, index) => {
            const inputId = `question-${this.props.questionId}-answer-${index + 1}`;
            const isSelected = selectedAnswer === answer;

            return (
              <label
                className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-4 transition ${
                  isSelected
                    ? "border-indigo-500 bg-indigo-50 text-indigo-900 ring-2 ring-indigo-100"
                    : "border-slate-200 bg-white text-slate-700 hover:border-indigo-200 hover:bg-slate-50"
                }`}
                htmlFor={inputId}
                key={answer}
              >
                <input
                  checked={isSelected}
                  className="h-4 w-4 accent-indigo-600"
                  id={inputId}
                  name={`question-${this.props.questionId}`}
                  onChange={this.addAnswer}
                  type="radio"
                  value={answer}
                />
                <span className="font-semibold">{answer}</span>
              </label>
            );
          })}
        </fieldset>

        <div className="mt-8 flex flex-col-reverse justify-between gap-3 sm:flex-row">
          <button
            className="rounded-xl border border-slate-300 px-5 py-3 font-bold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            disabled={this.props.questionId === 1}
            onClick={this.props.previousQuestion}
            type="button"
          >
            ← Назад
          </button>
          {this.props.questionId < this.props.count ? (
            <button
              className="rounded-xl bg-indigo-600 px-5 py-3 font-bold text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-200"
              onClick={this.props.nextQuestion}
              type="button"
            >
              Наступне →
            </button>
          ) : (
            <button
              className="rounded-xl bg-emerald-600 px-5 py-3 font-bold text-white transition hover:bg-emerald-700 focus:outline-none focus:ring-4 focus:ring-emerald-200"
              onClick={() => this.props.stopQuiz(this.state.userAnswers)}
              type="button"
            >
              Завершити тест
            </button>
          )}
        </div>
      </section>
    );
  }
}

export default TestQuestion;
