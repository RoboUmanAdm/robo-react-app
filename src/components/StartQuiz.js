import React, { Component } from "react";

export class StartQuiz extends Component {
  render() {
    return (
      <section className="w-full max-w-2xl rounded-3xl border border-white/70 bg-white p-7 text-center shadow-xl shadow-slate-900/10 sm:p-12">
        <span className="inline-flex rounded-full bg-emerald-100 px-4 py-1.5 text-sm font-bold text-emerald-700">
          Тест готовий
        </span>
        <h2 className="mt-5 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
          {this.props.name}
        </h2>
        <p className="mx-auto mt-3 max-w-lg leading-7 text-slate-600">{this.props.description}</p>
        <p className="mt-6 text-sm text-slate-500">
          На проходження тесту дається {Math.ceil(this.props.time / 60)} хвилини. Успіхів!
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            className="rounded-xl bg-indigo-600 px-7 py-3 font-bold text-white shadow-md shadow-indigo-600/20 transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-200"
            onClick={this.props.startQuiz}
            type="button"
          >
            Почати тест
          </button>
          <button
            className="rounded-xl border border-slate-300 px-7 py-3 font-bold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-slate-200"
            onClick={this.props.onBack}
            type="button"
          >
            Обрати інший тест
          </button>
        </div>
      </section>
    );
  }
}

export default StartQuiz;
