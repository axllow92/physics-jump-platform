"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Callout, LessonText } from "@/app/components/LessonText";

function degToRad(deg: number) {
  return (deg * Math.PI) / 180;
}

type Strategy = {
  name: string;
  angle: number;
  speed: number;
  vx: number;
  vy: number;
  time: number;
  distance: number;
};

function calcJump(angle: number, speed: number, g = 9.8) {
  const vx = speed * Math.cos(degToRad(angle));
  const vy = speed * Math.sin(degToRad(angle));
  const time = (2 * vy) / g;
  const distance = vx * time;
  return { vx, vy, time, distance };
}

export default function Lesson3() {
  // “форма/ресурс”: базовая скорость
  const [baseSpeed, setBaseSpeed] = useState(10);

  // фокус на высоту (0..100)
  const [focus, setFocus] = useState(50);

  // насколько “высота” режет скорость (м/с при focus=100)
  const [penalty, setPenalty] = useState(2.5);

  // Стратегия A: “прыгай выше”
  const higherAngle = Math.round(25 + (45 * focus) / 100); // 25..70
  const higherSpeed = Math.max(1, baseSpeed - penalty * (focus / 100));

  // Стратегия B: “в дальность” (чуть меньший угол, меньше штраф)
  const fartherAngle = Math.round(20 + (20 * (100 - focus)) / 100); // 20..40
  const fartherSpeed = Math.max(1, baseSpeed - penalty * 0.35 * (focus / 100));

  const higher: Strategy = useMemo(() => {
    const r = calcJump(higherAngle, higherSpeed);
    return {
      name: "Стратегия A: «Прыгай выше»",
      angle: higherAngle,
      speed: higherSpeed,
      ...r,
    };
  }, [higherAngle, higherSpeed]);

  const farther: Strategy = useMemo(() => {
    const r = calcJump(fartherAngle, fartherSpeed);
    return {
      name: "Стратегия B: «В дальность»",
      angle: fartherAngle,
      speed: fartherSpeed,
      ...r,
    };
  }, [fartherAngle, fartherSpeed]);

  const winner = higher.distance > farther.distance ? higher : farther;

  return (
    <main className="min-h-screen bg-gray-950 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex gap-4 items-center">
          <Link href="/courses/physics-jump" className="text-blue-400 hover:underline">
            ← Назад к курсу
          </Link>
          <span className="text-gray-600">•</span>
          <Link href="/" className="text-blue-400 hover:underline">
            На главную
          </Link>
        </div>

        <h1 className="text-4xl font-bold mt-6 mb-2">
          Урок 3: Миф «прыгай выше»
        </h1>
        <p className="text-gray-300 mb-6">
          Разберём, почему совет “прыгай выше” иногда реально ухудшает дальность.
        </p>

        <LessonText title="1) Почему миф звучит логично">
          <p>
            Кажется: чем выше подпрыгнул — тем дольше летишь — тем дальше улетишь.
            В этом есть смысл, потому что большая высота обычно означает большее время в воздухе.
          </p>
          <Callout>
            Но дальность — это <b>время в воздухе × скорость вперёд</b>.
            Если ради высоты падает скорость “вперёд”, итог может стать хуже.
          </Callout>
        </LessonText>

        <LessonText title="2) Где именно возникает проблема">
          <p>
            У человека ограничена “мощность” отталкивания. Если ты сильнее “толкаешь вверх”,
            часто становится сложнее сохранить разгон вперёд.
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Увеличили угол → время в воздухе растёт ✅</li>
            <li>Но скорость вперёд может упасть ❗</li>
            <li>Если vx падает сильно — дальность уменьшается</li>
          </ul>
        </LessonText>

        <LessonText title="3) Что проверим в интерактиве">
          <p>
            Сравним две стратегии:
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li><b>«Прыгай выше»</b> — большой угол, но скорость может падать сильнее</li>
            <li><b>«В дальность»</b> — более практичный угол и меньшая потеря скорости</li>
          </ul>
          <Callout>
            Поиграй “Фокусом на высоту” и “Штрафом скорости” и посмотри, когда миф ломается.
          </Callout>
        </LessonText>

        <LessonText title="4) Практика: сравнение стратегий">
          <div className="bg-gray-950/40 border border-gray-800 p-5 rounded-2xl">
            <div className="mb-4">
              <label className="block mb-2">
                Базовая скорость (форма): <b>{baseSpeed.toFixed(1)}</b> м/с
              </label>
              <input
                type="range"
                min="5"
                max="14"
                step="0.1"
                value={baseSpeed}
                onChange={(e) => setBaseSpeed(Number(e.target.value))}
                className="w-full"
              />
            </div>

            <div className="mb-4">
              <label className="block mb-2">
                Фокус на высоту: <b>{focus}%</b>
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={focus}
                onChange={(e) => setFocus(Number(e.target.value))}
                className="w-full"
              />
              <p className="text-gray-500 text-sm mt-1">
                0% — больше “вперёд”, 100% — максимальный упор “вверх”.
              </p>
            </div>

            <div className="mb-6">
              <label className="block mb-2">
                Штраф скорости за “вверх”: <b>{penalty.toFixed(1)}</b> м/с (при 100%)
              </label>
              <input
                type="range"
                min="0"
                max="5"
                step="0.1"
                value={penalty}
                onChange={(e) => setPenalty(Number(e.target.value))}
                className="w-full"
              />
              <p className="text-gray-500 text-sm mt-1">
                Если поставить 0 — “прыгай выше” почти всегда выигрывает (идеальная модель).
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gray-800 p-4 rounded-xl">
                <h3 className="text-lg font-semibold mb-2">{higher.name}</h3>
                <p className="text-gray-300">
                  угол: <b>{higher.angle}°</b>, скорость: <b>{higher.speed.toFixed(2)}</b> м/с
                </p>
                <p className="text-gray-400">
                  vx: {higher.vx.toFixed(2)} • vy: {higher.vy.toFixed(2)} • t: {higher.time.toFixed(2)}
                </p>
                <p className="text-xl font-semibold mt-3">
                  дальность: {higher.distance.toFixed(2)} м
                </p>
              </div>

              <div className="bg-gray-800 p-4 rounded-xl">
                <h3 className="text-lg font-semibold mb-2">{farther.name}</h3>
                <p className="text-gray-300">
                  угол: <b>{farther.angle}°</b>, скорость: <b>{farther.speed.toFixed(2)}</b> м/с
                </p>
                <p className="text-gray-400">
                  vx: {farther.vx.toFixed(2)} • vy: {farther.vy.toFixed(2)} • t: {farther.time.toFixed(2)}
                </p>
                <p className="text-xl font-semibold mt-3">
                  дальность: {farther.distance.toFixed(2)} м
                </p>
              </div>
            </div>

            <div className="mt-4 bg-gray-800 p-4 rounded-xl">
              <p className="text-gray-200">
                Побеждает сейчас: <b>{winner.name}</b>
              </p>
              <p className="text-gray-400 text-sm mt-1">
                Попробуй: focus = 90 и penalty = 4. Что стало с дальностью?
              </p>
            </div>
          </div>
        </LessonText>

        <LessonText title="5) Итог">
          <ul className="text-gray-300 list-disc pl-6 space-y-2">
            <li>Высота сама по себе не гарантирует дальность.</li>
            <li>Если ради высоты падает скорость вперёд — результат может ухудшиться.</li>
            <li>Лучший прыжок — это баланс “вверх” и “вперёд”.</li>
          </ul>
        </LessonText>

        <Link
          href="/courses/physics-jump"
          className="inline-block bg-green-600 hover:bg-green-500 transition px-6 py-3 rounded-xl font-semibold"
        >
          Завершить урок
        </Link>
      </div>
    </main>
  );
}
