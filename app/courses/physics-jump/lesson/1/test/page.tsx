"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Callout, LessonText } from "@/app/components/LessonText";

type Question =
  | {
      id: string;
      type: "single";
      prompt: string;
      options: { id: string; text: string }[];
      correctId: string;
      explanation: string;
    }
  | {
      id: string;
      type: "multi";
      prompt: string;
      options: { id: string; text: string }[];
      correctIds: string[];
      explanation: string;
    };

function setsEqual(a: Set<string>, b: Set<string>) {
  if (a.size !== b.size) return false;
  for (const x of a) if (!b.has(x)) return false;
  return true;
}

export default function Lesson1TestPage() {
  const questions: Question[] = useMemo(
    () => [
      {
        id: "q1",
        type: "single",
        prompt: "Что означает vx?",
        options: [
          { id: "a", text: "Вертикальная скорость (вверх)" },
          { id: "b", text: "Горизонтальная скорость (вперёд)" },
          { id: "c", text: "Скорость падения из-за g" },
        ],
        correctId: "b",
        explanation: "vx — это горизонтальная составляющая скорости: “вперёд”.",
      },
      {
        id: "q2",
        type: "single",
        prompt: "Что произойдёт с временем полёта, если увеличить vy?",
        options: [
          { id: "a", text: "Уменьшится" },
          { id: "b", text: "Почти не изменится" },
          { id: "c", text: "Увеличится" },
        ],
        correctId: "c",
        explanation: "T ≈ 2·vy/g — чем больше vy, тем дольше полёт.",
      },
      {
        id: "q3",
        type: "multi",
        prompt: "Какие утверждения верны? (выбери все правильные)",
        options: [
          { id: "a", text: "Дальность примерно L ≈ vx · T" },
          { id: "b", text: "Если увеличить скорость v, дальность всегда уменьшится" },
          { id: "c", text: "Угол влияет и на vx, и на vy" },
          { id: "d", text: "g ≈ 9.8 м/с²" },
        ],
        correctIds: ["a", "c", "d"],
        explanation:
          "Верно: L ≈ vx·T, угол влияет на обе компоненты, g около 9.8 м/с².",
      },
      {
        id: "q4",
        type: "single",
        prompt: "Если сделать угол очень большим (например 80°), дальность чаще всего…",
        options: [
          { id: "a", text: "Станет максимальной" },
          { id: "b", text: "Станет маленькой из-за маленького vx" },
          { id: "c", text: "Не зависит от угла" },
        ],
        correctId: "b",
        explanation:
          "При 80° vx маленький, поэтому дальность обычно падает, даже если время больше.",
      },
      {
        id: "q5",
        type: "single",
        prompt: "Какая идея самая главная из урока 1?",
        options: [
          { id: "a", text: "Нужно прыгать как можно выше" },
          { id: "b", text: "Дальность — это баланс “вверх” и “вперёд”" },
          { id: "c", text: "Угол всегда должен быть 45°" },
        ],
        correctId: "b",
        explanation:
          "Дальность зависит от времени в воздухе (vy) и скорости вперёд (vx).",
      },
    ],
    []
  );

  const [answersSingle, setAnswersSingle] = useState<Record<string, string>>({});
  const [answersMulti, setAnswersMulti] = useState<Record<string, Set<string>>>(
    {}
  );
  const [submitted, setSubmitted] = useState(false);

  const score = useMemo(() => {
    let correct = 0;

    for (const q of questions) {
      if (q.type === "single") {
        if (answersSingle[q.id] === q.correctId) correct++;
      } else {
        const chosen = answersMulti[q.id] ?? new Set<string>();
        if (setsEqual(chosen, new Set(q.correctIds))) correct++;
      }
    }

    const total = questions.length;
    const percent = Math.round((correct / total) * 100);
    return { correct, total, percent };
  }, [answersSingle, answersMulti, questions]);

  function toggleMulti(qid: string, oid: string) {
    setAnswersMulti((prev) => {
      const next = new Map(Object.entries(prev).map(([k, v]) => [k, v] as const));
      const current = next.get(qid) ?? new Set<string>();
      const copy = new Set(current);
      if (copy.has(oid)) copy.delete(oid);
      else copy.add(oid);
      next.set(qid, copy);
      return Object.fromEntries(next);
    });
  }

  function onSubmit() {
    setSubmitted(true);

    // Сохраняем результат (чтобы потом можно было показывать прогресс)
    try {
      localStorage.setItem("physics_jump_lesson1_score", String(score.percent));
      localStorage.setItem("physics_jump_lesson1_done", "true");
    } catch {}
  }

  return (
    <main className="min-h-screen bg-gray-950 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex gap-4 items-center">
          <Link
            href="/courses/physics-jump/lesson/1"
            className="text-blue-400 hover:underline"
          >
            ← Назад к уроку
          </Link>
          <span className="text-gray-600">•</span>
          <Link href="/courses/physics-jump" className="text-blue-400 hover:underline">
            К курсу
          </Link>
        </div>

        <h1 className="text-4xl font-bold mt-6 mb-2">Тест по уроку 1</h1>
        <p className="text-gray-300 mb-6">
          Ответь на вопросы и получи процент выполнения.
        </p>

        {questions.map((q, idx) => (
          <LessonText key={q.id} title={`Вопрос ${idx + 1}`}>
            <p className="text-gray-200">{q.prompt}</p>

            <div className="space-y-2 mt-3">
              {q.options.map((opt) => {
                const isChosen =
                  q.type === "single"
                    ? answersSingle[q.id] === opt.id
                    : (answersMulti[q.id] ?? new Set()).has(opt.id);

                const isCorrect =
                  q.type === "single"
                    ? opt.id === q.correctId
                    : q.correctIds.includes(opt.id);

                const showGreen = submitted && isCorrect;
                const showRed = submitted && isChosen && !isCorrect;

                return (
                  <label
                    key={opt.id}
                    className={[
                      "flex items-center gap-3 p-3 rounded-xl border cursor-pointer select-none",
                      "border-gray-800 bg-gray-950/30",
                      isChosen ? "ring-2 ring-blue-600/50" : "",
                      showGreen ? "border-green-600/60 bg-green-600/10" : "",
                      showRed ? "border-red-600/60 bg-red-600/10" : "",
                    ].join(" ")}
                  >
                    {q.type === "single" ? (
                      <input
                        type="radio"
                        name={q.id}
                        checked={isChosen}
                        onChange={() =>
                          setAnswersSingle((p) => ({ ...p, [q.id]: opt.id }))
                        }
                      />
                    ) : (
                      <input
                        type="checkbox"
                        checked={isChosen}
                        onChange={() => toggleMulti(q.id, opt.id)}
                      />
                    )}

                    <span>{opt.text}</span>
                  </label>
                );
              })}
            </div>

            {submitted && (
              <Callout>
                <b>Пояснение:</b> {q.explanation}
              </Callout>
            )}
          </LessonText>
        ))}

        {!submitted ? (
          <button
            onClick={onSubmit}
            className="bg-blue-600 hover:bg-blue-500 transition px-6 py-3 rounded-xl font-semibold"
          >
            Проверить ответы
          </button>
        ) : (
          <div className="bg-gray-900 rounded-2xl p-6 shadow-lg">
            <h2 className="text-2xl font-semibold mb-2">Результат</h2>
            <p className="text-gray-300">
              Правильных: <b>{score.correct}</b> из <b>{score.total}</b>
            </p>
            <p className="text-3xl font-bold mt-2">
              {score.percent}%
            </p>

            <div className="mt-4 flex gap-3 flex-wrap">
              <Link
                href="/courses/physics-jump"
                className="inline-block bg-green-600 hover:bg-green-500 transition px-6 py-3 rounded-xl font-semibold"
              >
                Вернуться к курсу
              </Link>
              <Link
                href="/courses/physics-jump/lesson/2"
                className="inline-block bg-blue-600 hover:bg-blue-500 transition px-6 py-3 rounded-xl font-semibold"
              >
                К уроку 2 →
              </Link>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
