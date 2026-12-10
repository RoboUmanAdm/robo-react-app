import React, { Component } from "react";

export class QuizResults extends Component {
  render() {
    const { info, results } = this.props;
    const correctCount = info.questions.reduce(
      (count, question, index) => count + (question.correctAnswer === results[index] ? 1 : 0),
      0
    );

    return (
      <section className="w-full max-w-3xl rounded-3xl border border-white/70 bg-white p-5 shadow-xl shadow-slate-900/10 sm:p-8">
        <div className="text-center">
          <span className="inline-flex rounded-full bg-indigo-100 px-4 py-1.5 text-sm font-bold text-indigo-700">
            Тест завершено
          </span>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-900">{info.quizName}</h2>
          <p className="mt-2 text-slate-600">Твій результат</p>
          <p className="mt-1 text-5xl font-black text-indigo-700">
            {correctCount}
            <span className="text-2xl text-slate-400">/{info.questions.length}</span>
          </p>
        </div>

        <div className="mt-8 space-y-4">
          {info.questions.map((question, index) => (
            <article className="rounded-2xl border border-slate-200 p-4 sm:p-5" key={question.questionId}>
              <h3 className="font-bold leading-6 text-slate-900">
                <span className="mr-2 text-indigo-600">{index + 1}.</span>
                {question.questionText}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {question.answers.map((answer) => {
                  const isCorrect = answer === question.correctAnswer;
                  const isSelected = answer === results[index];
                  const answerStyle = isCorrect
                    ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                    : isSelected
                      ? "border-rose-300 bg-rose-50 text-rose-800"
                      : "border-slate-200 bg-slate-50 text-slate-600";

                  return (
                    <li className={`rounded-lg border px-3 py-2 text-sm font-semibold ${answerStyle}`} key={answer}>
                      {answer}
                      {isCorrect ? " · правильно" : isSelected ? " · твоя відповідь" : ""}
                    </li>
                  );
                })}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            className="rounded-xl bg-indigo-600 px-6 py-3 font-bold text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-200"
            onClick={this.props.tryAgain}
            type="button"
          >
            Спробувати ще раз
          </button>
          <button
            className="rounded-xl border border-slate-300 px-6 py-3 font-bold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-slate-200"
            onClick={this.props.onBack}
            type="button"
          >
            До вибору тестів
          </button>
        </div>
      </section>
    );
  }
}

export default QuizResults;
