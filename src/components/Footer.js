import React from "react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white/70">
      <div className="mx-auto max-w-6xl px-4 py-5 text-center text-sm font-medium text-slate-500 sm:px-6 lg:px-8">
        © {new Date().getFullYear()} RoboQuiz · Успіхів у навчанні!
      </div>
    </footer>
  );
}
