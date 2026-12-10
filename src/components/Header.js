import React from "react";

export default function Header() {
  return (
    <header className="border-b border-white/10 bg-slate-950 text-white">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <img
          className="h-12 w-12 rounded-2xl object-cover shadow-lg shadow-indigo-950/30 sm:h-14 sm:w-14"
          src={`${process.env.PUBLIC_URL}/image/Header_image.jpg`}
          alt=""
        />
        <div>
          <h1 className="text-xl font-black tracking-tight sm:text-2xl">RoboQuiz</h1>
          <p className="text-xs font-medium text-slate-400 sm:text-sm">Навчайся. Перевіряй. Перемагай.</p>
        </div>
      </div>
    </header>
  );
}
