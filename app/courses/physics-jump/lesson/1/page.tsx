"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import FloatingOrbs from "@/app/components/FloatingOrbs";
import { Callout, LessonText } from "@/app/components/LessonText";

function degToRad(deg: number) {
  return (deg * Math.PI) / 180;
}

export default function Lesson1Page() {
  const [angle, setAngle] = useState(35);
  const [speed, setSpeed] = useState(8);

  const g = 9.8;

  const { vx, vy, time, distance } = useMemo(() => {
    const vx = speed * Math.cos(degToRad(angle));
    const vy = speed * Math.sin(degToRad(angle));
    const time = (2 * vy) / g;
    const distance = vx * time;
    return { vx, vy, time, distance };
  }, [angle, speed]);

  return (
    <main className="relative min-h-screen bg-gray-950 text-white p-8 overflow-hidden">
      <FloatingOrbs />

      <div className="relative z-10 max-w-4xl mx-auto fade-in">
        <div className="flex gap-4 items-center">
          <Link href="/courses/physics-jump" className="text-blue-400 hover:underline">
            ← Назад к курсу
          </Link>
          <span className="text-gray-600">•</span>
          <Link href="/" className="text-blue-400 hover:underline">
            На главную
          </Link>
        </div>

        <h1 className="text-4xl font-bold mt-6 mb-2">Урок 1: Скорость и угол</h1>
        <p className="text-gray-300 mb-6">
          Разберём, от чего зависит дальность прыжка, и проверим это в симуляции.
        </p>

        <LessonText title="1) Сначала идея">
          <p>
            Прыжок можно представить как полёт “снаряда”: после отталкивания тело летит,
            а вниз его тянет гравитация.
          </p>
          <Callout>
            <b>Главное:</b> дальность зависит от <b>скорости</b> отталкивания <b>v</b> и{" "}
            <b>угла</b> <b>θ</b>.
          </Callout>
        </LessonText>

        <LessonText title="2) Куда “уходит” скорость">
          <p>
            Скорость отталкивания можно разложить на две части: <b>вперёд</b> и <b>вверх</b>.
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>
              <b>vx = v · cos(θ)</b> — горизонтальная скорость (“вперёд”)
            </li>
            <li>
              <b>vy = v · sin(θ)</b> — вертикальная скорость (“вверх”)
            </li>
          </ul>
          <Callout>
            Если увеличивать угол, обычно растёт <b>vy</b>, но может падать <b>vx</b>.
            Поэтому не всегда “выше” = “дальше”.
          </Callout>
        </LessonText>

        <LessonText title="3) Мини-формулы (коротко)">
          <p>В упрощённой модели время полёта:</p>
          <Callout>
            <b>T ≈ 2·vy / g</b>, где <b>g ≈ 9.8 м/с²</b>
          </Callout>
          <p>А дальность примерно:</p>
          <Callout>
            <b>L ≈ vx · T</b>
          </Callout>
        </LessonText>

        <LessonText title="4) Практика: симулятор">
          <p className="text-gray-400">
            Двигай ползунки и следи за vx, временем полёта и дальностью.
          </p>

          <div className="mt-4 bg-gray-950/40 border border-gray-800 p-5 rounded-2xl">
            <div className="mb-4">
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

            <div className="mb-6">
              <label className="block mb-2">
                Скорость v: <b>{speed} м/с</b>
              </label>
              <input
                type="range"
                min="2"
                max="15"
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
                className="w-full"
              />
            </div>

            <div className="bg-gray-800 p-4 rounded-xl">
              <p>
                vx (вперёд): <b>{vx.toFixed(2)} м/с</b>
              </p>
              <p>
                vy (вверх): <b>{vy.toFixed(2)} м/с</b>
              </p>
              <p>
                Время полёта T: <b>{time.toFixed(2)} с</b>
              </p>
              <p className="text-xl font-semibold mt-2">
                Дальность L: {distance.toFixed(2)} м
              </p>
            </div>
          </div>
        </LessonText>

        <Link
          href="/courses/physics-jump/lesson/1/test"
          className="relative z-20 inline-block bg-blue-600 hover:bg-blue-500 transition px-6 py-3 rounded-xl font-semibold"
        >
          Пройти тест →
        </Link>
      </div>
    </main>
  );
}
