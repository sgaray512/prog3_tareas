import Link from "next/link";

export default async function CommentsByNote({ params }) {
  const { id } = await params;

  const comments = {
    id: id,
    title: id === "1" ? "nota 1" : `nota ${id}`,
  }

  return (
    <div className="flex flex-1 items-center justify-center bg-zinc-50 dark:bg-black">
      <main className="w-full max-w-3xl p-8 bg-white dark:bg-black">

        <h1 className="text-2xl font-bold mb-6">
          Comentarios de la {comments.title}
        </h1>

        <div className="flex flex-col gap-4">

          <div className="p-4 bg-zinc-800 text-white rounded-lg">
            <p>Muy buena nota</p>
          </div>

          <div className="p-4 bg-zinc-800 text-white rounded-lg">
            <p>Me ayudó bastante!</p>
          </div>

          <div className="p-4 bg-zinc-800 text-white rounded-lg">
            <p>Excelente nota!</p>
          </div>

        </div>

        <Link
          href={`/comments/create`}
          className="inline-block mt-6 text-blue-500 hover:underline"
        >
          Agregar comentario
        </Link>

      </main>
    </div>
  );
}