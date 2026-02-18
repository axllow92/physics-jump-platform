import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-950 text-white flex items-center justify-center p-6">
      <div className="max-w-3xl w-full bg-gray-900 rounded-2xl p-10 shadow-lg">
        <h1 className="text-4xl font-bold mb-4">
          Платформа обучения: Физика прыжка
        </h1>

        <p className="text-gray-300 text-lg mb-8">
          Интерактивный курс с симуляциями и тестами: угол, скорость, дальность
          и разрушение мифов.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="font-semibold text-xl mb-2">📘 Теория</h2>
            <p className="text-gray-400">
              Простые формулы и объяснения без перегруза.
            </p>
          </div>

          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="font-semibold text-xl mb-2">🕹 Симуляции</h2>
            <p className="text-gray-400">
              Меняй угол и скорость и смотри траекторию.
            </p>
          </div>

          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="font-semibold text-xl mb-2">✅ Тесты</h2>
            <p className="text-gray-400">
              Проверка знаний после каждого модуля.
            </p>
          </div>
        </div>

        <Link
          href="/courses/physics-jump"
          className="inline-block bg-blue-600 hover:bg-blue-500 transition px-6 py-3 rounded-xl font-semibold text-lg"
        >
          Начать курс
        </Link>

        <p className="text-gray-500 mt-6 text-sm">
          Школьный проект • Next.js + Tailwind • 2026
        </p>
      </div>
    </main>
  );
}
