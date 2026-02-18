"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import FloatingOrbs from "@/app/components/FloatingOrbs";

function ProgressBadge({ percent }: { percent: number | null }) {
  // показываем "не пройден", если результата нет
  if (percent === null || Number.isNaN(percent)) {
    return (
      <span className="text-xs bg-gray-700 text-gray-200 px-3 py-1 rounded-full">
        не пройден
      </span>
    );
  }

  let color = "bg-red-600";
  if (percent >= 50) color = "bg-yellow-500";
  if (percent >= 80) color = "bg-green-600";

  return (
    <span className={`text-xs ${color} text-white px-3 py-1 rounded-full`}>
      {percent}%
    </span>
  );
}

function ModuleCard({
  title,
  description,
  href,
  percent,
  buttonText,
}: {
  title: string;
  description: string;
  href: string;
  percent: number | null;
  buttonText: string;
}) {
  return (
    <div className="relative bg-gray-900 rounded-2xl p-6 shadow-lg mb-6 card-pop">
      {/* Бейдж сверху справа */}
      <div className="absolute top-5 right-5 z-20">
        <ProgressBadge percent={percent} />
      </div>

      {/* запас справа, чтобы заголовок не залез на бейдж */}
      <h2 className="text-2xl font-semibold pr-28">{title}</h2>

      <p className="text-gray-400 mt-2 mb-4">{description}</p>

      {/* ВАЖНО: z-20 чтобы кнопка была поверх любых слоёв */}
      <Link
        href={href}
        className="relative z-20 inline-block bg-blue-600 hover:bg-blue-500 transition px-5 py-2 rounded-xl font-semibold"
      >
        {buttonText}
      </Link>
    </div>
  );
}

export default function CoursePage() {
  const [lesson1, setLesson1] = useState<number | null>(null);
  const [lesson2, setLesson2] = useState<number | null>(null);
  const [lesson3, setLesson3] = useState<number | null>(null);

  useEffect(() => {
    const l1 = localStorage.getItem("physics_jump_lesson1_score");
    const l2 = localStorage.getItem("physics_jump_lesson2_score");
    const l3 = localStorage.getItem("physics_jump_lesson3_score");

    setLesson1(l1 ? Number(l1) : null);
    setLesson2(l2 ? Number(l2) : null);
    setLesson3(l3 ? Number(l3) : null);
  }, []);

  return (
    <main className="relative min-h-screen bg-gray-950 text-white p-8 overflow-hidden">
      {/* Фон: должен быть НИЖЕ всего и не ловить клики */}
      <FloatingOrbs />

      {/* Контент поверх */}
      <div className="relative z-10 max-w-4xl mx-auto fade-in">
        <Link href="/" className="text-blue-400 hover:underline">
          ← На главную
        </Link>

        <h1 className="text-4xl font-bold mt-6 mb-2">Курс: Физика прыжка</h1>

        <p className="text-gray-300 text-lg mb-10">
          Курс с симуляциями, формулами и тестами. Учимся оптимизировать прыжок.
        </p>

        <ModuleCard
          title="Модуль 1: Основы"
          description="Скорость и угол. Учимся считать дальность прыжка."
          href="/courses/physics-jump/lesson/1"
          percent={lesson1}
          buttonText="Открыть урок 1"
        />

        <ModuleCard
          title="Модуль 2: Почему не 45°?"
          description="Разбираем мифы и ищем оптимальный угол при ограниченной силе."
          href="/courses/physics-jump/lesson/2"
          percent={lesson2}
          buttonText="Открыть урок 2"
        />

        <ModuleCard
          title="Модуль 3: Мифы спорта"
          description="Почему “прыгай выше” иногда ухудшает результат."
          href="/courses/physics-jump/lesson/3"
          percent={lesson3}
          buttonText="Открыть урок 3"
        />
      </div>
    </main>
  );
}
