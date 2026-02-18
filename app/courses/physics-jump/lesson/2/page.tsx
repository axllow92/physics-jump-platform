"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Callout, LessonText } from "@/app/components/LessonText";

function degToRad(deg: number) {
  return (deg * Math.PI) / 180;
}

export default function Lesson2() {
  const g = 9.8;

  // v0 — “базовая скорость” при низких углах
  const [v0, setV0] = useState(10);

  // k — насколько сильно падает скорость при росте угла (м/с на каждые 10°)
  const [kPer10deg, setKPer10deg] = useState(0.8);

  // текущий угол для эксперимента
  const [angle, setAngle] = useState(35);

  // Модель: v(θ) = max(0.5, v0 - k * (θ/10))
  const speed = Math.max(0.5, v0 - kPer10deg * (angle / 10));

  const { vx, vy, time, distance } = useMemo(() => {
    const vx = speed * Math.cos(degToRad(angle));
    const vy = speed * Math.sin(degToRad(angle));
    const time = (2 * vy) / g;
    const distance = vx * time;
    return { vx, vy, time, distance };
  }, [angle, speed]);

  // Поиск лучшего угла (перебор 10..80)
  const best = useMemo(() => {
    let bestAngle = 10;
    let bestDist = -1;

    for (let a = 10; a <= 80; a++) {
      const v = Math.max(0.5, v0 - kPer10deg * (a / 10));
      const vx = v * Math.cos(degToRad(a));
      const vy = v * Math.sin(degToRad(a));
      const t = (2 * vy) / g;
      const d = vx * t;

      if (d > bestDist) {
        bestDist = d;
        bestAngle = a;
      }
    }
    return { bestAngle, bestDist };
  }, [v0, kPer10deg]);

  return (
    <main className="min-h-screen bg-gray-950 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex gap-4 items-center">
          <Link
            href="/courses/physics-jump"
            className="text-blue-400 hover:underline"
          >
            ← Назад к курсу
          </Link>
          <span className="text-gray-600">•</span>
          <Link href="/" className="text-blue-400 hover:underline">
            На главную
          </Link>
        </div>

        <h1 className="text-4xl font-bold mt-6 mb-2">Урок 2: Почему не 45°?</h1>
        <p className="text-gray-300 mb-6">
          Разбираем главный миф: “максимальная дальность всегда при 45°”.
        </p>

        <LessonText title="1) Откуда взялось 45°">
          <p>
            В идеальной школьной модели (без воздуха, скорость одинаковая при
            любом угле, старт и финиш на одной высоте) действительно получается:
          </p>
          <Callout>
            максимальная дальность часто при <b>45°</b>.
          </Callout>
          <p>
            Но в реальной жизни у человека так не выходит: если ты делаешь угол
            слишком большим, тебе трудно сохранить высокую скорость.
          </p>
        </LessonText>

        <LessonText title="2) Что ломает “идеальную” картинку">
          <p>В прыжке есть ограничение: ты не можешь “бесплатно” увеличить и высоту, и разгон.</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Большой угол даёт больше времени в воздухе ✅</li>
            <li>Но часто уменьшает скорость вперёд (vx) ❗</li>
            <li>А дальность = время в воздухе × скорость вперёд</li>
          </ul>
          <Callout>
            Поэтому в спорте оптимальный угол часто <b>меньше 45°</b>.
          </Callout>
        </LessonText>

        <LessonText title="3) Что мы проверим">
          <p>
            Мы введём простую модель: чем больше угол, тем меньше скорость:
          </p>
          <Callout>
            v(θ) = v0 − k · (θ/10)
          </Callout>
          <p className="text-gray-400">
            Это не “истина”, а удобная модель, чтобы увидеть эффект ограниченной силы.
          </p>
        </LessonText>

        <LessonText title="4) Практика: найди лучший угол">
          <p className="text-gray-400">
            Двигай ползунки: v0 (базовая скорость) и k (насколько режется скорость).
            Смотри, как меняется лучший угол.
          </p>

          <div className="mt-4 bg-gray-950/40 border border-gray-800 p-5 rounded-2xl">
            <div className="mb-4">
              <label className="block mb-2">
                Базовая скорость v0: <b>{v0.toFixed(1)}</b> м/с
              </label>
              <input
                type="range"
                min="4"
                max="14"
                step="0.1"
                value={v0}
                onChange={(e) => setV0(Number(e.target.value))}
                className="w-full"
              />
            </div>

            <div className="mb-4">
              <label className="block mb-2">
                Потеря скорости k: <b>{kPer10deg.toFixed(1)}</b> м/с на каждые 10°
              </label>
              <input
                type="range"
                min="0"
                max="2.5"
                step="0.1"
                value={kPer10deg}
                onChange={(e) => setKPer10deg(Number(e.target.value))}
                className="w-full"
              />
              <p className="text-gray-500 text-sm mt-1">
                k = 0 → почти идеальная модель (там чаще выигрывает 45°)
              </p>
            </div>

            <div className="mb-6">
              <label className="block mb-2">
                Угол θ: <b>{angle}°</b>
              </label>
              <input
                type="range"
                min="10"
                max="80"
                value={angle}
                onChange={(e) => setAngle(Number(e.target.value))}
                className="w-full"
              />
            </div>

            <div className="bg-gray-800 p-4 rounded-xl">
              <p>
                Текущая скорость v(θ): <b>{speed.toFixed(2)}</b> м/с
              </p>
              <p>
                vx: <b>{vx.toFixed(2)}</b> м/с • vy: <b>{vy.toFixed(2)}</b> м/с
              </p>
              <p>
                Время полёта: <b>{time.toFixed(2)}</b> с
              </p>
              <p className="text-xl font-semibold mt-2">
                Дальность: {distance.toFixed(2)} м
              </p>

              <div className="mt-4 pt-4 border-t border-gray-700">
                <p className="text-gray-300">
                  Лучший угол для этих условий: <b>{best.bestAngle}°</b>
                </p>
                <p className="text-gray-300">
                  Максимальная дальность: <b>{best.bestDist.toFixed(2)} м</b>
                </p>
              </div>
            </div>

            <div className="mt-4 text-gray-400 text-sm">
              Подсказка: поставь k = 0 и проверь, какой угол будет лучшим. Потом увеличь k и сравни.
            </div>
          </div>
        </LessonText>

        <LessonText title="5) Мини-вывод">
          <ul className="text-gray-300 list-disc pl-6 space-y-2">
            <li>45° — максимум в идеальной модели при фиксированной скорости.</li>
            <li>Если скорость падает при большом угле — оптимум сдвигается ниже 45°.</li>
            <li>В реальном прыжке важен баланс: “вверх” + “вперёд”.</li>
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
