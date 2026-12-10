import React from "react";

export class StartPage extends React.Component {
  render() {
    return (
      <section className="w-full">
        <div className="mb-8 text-center">
          <span className="inline-flex rounded-full bg-indigo-100 px-4 py-1.5 text-sm font-bold text-indigo-700">
            Час прокачати знання
          </span>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
            Обери свій тест
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base leading-7 text-slate-600">
            Перевір свої знання та дізнайся результат одразу після завершення.
          </p>
        </div>
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {this.props.quizes.map((quiz) => (
            <article
              className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-900/5 transition duration-200 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl"
              key={quiz.quizName}
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-100 text-xl font-black text-indigo-700">
                ∑
              </div>
              <h3 className="text-xl font-extrabold text-slate-900">{quiz.quizName}</h3>
              <p className="mt-2 min-h-12 leading-6 text-slate-600">{quiz.quizDescription}</p>
              <div className="mt-5 flex items-center justify-between text-sm font-semibold text-slate-500">
                <span>{quiz.questions.length} запитання</span>
                <span>{Math.ceil(quiz.time / 60)} хв</span>
              </div>
              <button
                className="mt-6 w-full rounded-xl bg-indigo-600 px-5 py-3 font-bold text-white shadow-md shadow-indigo-600/20 transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-200"
                onClick={() => this.props.chooseQuiz(this.props.quizes.indexOf(quiz))}
                type="button"
              >
                Обрати тест
              </button>
            </article>
          ))}
        </div>
      </section>
    );
  }
}

export default StartPage;
