import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-1 items-center justify-center bg-zinc-50 dark:bg-black">
      <main className="text-center">
        
        <h1 className="text-4xl font-bold text-black dark:text-white mb-4">
          Bienvenido a Notes App
        </h1>

        <p className="text-zinc-600 dark:text-zinc-400">
          Organiza tus notas de forma simple y rápida
        </p>
        <Link
          href="/notes"
          className="inline-block mt-6 px-6 py-3 rounded-full bg-black text-white dark:bg-white dark:text-black hover:opacity-80 transition"
          >
          Ver notas
        </Link>

      </main>
    </div>
  );
}