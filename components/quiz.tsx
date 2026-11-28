"use client";

import { useState } from "react";

export default function Quiz({
  question,
  options,
  answer,
  explanation,
}: {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
}) {
  const [picked, setPicked] = useState<number | null>(null);
  const done = picked !== null;

  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
      <p className="text-[15px] leading-relaxed font-medium text-slate-100">
        {question}
      </p>
      <div className="mt-3 space-y-2">
        {options.map((opt, i) => {
          const isAnswer = i === answer;
          const isPicked = i === picked;
          let cls =
            "border-white/10 bg-white/[0.02] text-slate-300 hover:bg-white/[0.06]";
          if (done && isAnswer)
            cls = "border-emerald-400/40 bg-emerald-400/10 text-emerald-100";
          else if (done && isPicked)
            cls = "border-rose-400/40 bg-rose-400/10 text-rose-100";
          else if (done) cls = "border-white/5 text-slate-500";
          return (
            <button
              key={i}
              disabled={done}
              onClick={() => setPicked(i)}
              className={`block w-full rounded-lg border px-3.5 py-2.5 text-left text-sm leading-relaxed transition ${cls}`}
            >
              <span className="mr-2 font-semibold text-slate-500">
                {String.fromCharCode(65 + i)}.
              </span>
              {opt}
              {done && isAnswer && (
                <span className="ml-2 font-semibold text-emerald-300">
                  ✓ Correct
                </span>
              )}
              {done && isPicked && !isAnswer && (
                <span className="ml-2 font-semibold text-rose-300">
                  ✗ Not quite
                </span>
              )}
            </button>
          );
        })}
      </div>
      {done && (
        <p className="mt-3 text-sm leading-relaxed text-slate-400">
          {explanation}
        </p>
      )}
      {!done && (
        <p className="mt-3 text-xs text-slate-500">Tap an answer to check it.</p>
      )}
    </div>
  );
}
