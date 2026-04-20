import Link from "next/link";

export default function CommentsPage() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            Comentarios
          </h1>

          <Link
            href={"/comments/create"}
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[200px]"
          >
            Crear comentario
          </Link>
        </div>

        {/* Comentario 1 */}
        <section className='w-full h-40 my-8 p-6 rounded-lg flex flex-col bg-zinc-800 text-white justify-between'>
          <p>Muy buena nota</p>

          <div className='flex flex-row justify-between'>
            <Link href={"/comments/1"} className='text-sm text-blue-500 hover:underline'>
              Ver detalle
            </Link>
            <Link href={"/notes/1"} className='text-sm text-blue-500 hover:underline'>
              Ver nota
            </Link>
          </div>
        </section>

        {/* Comentario 2 */}
        <section className='w-full h-40 my-8 p-6 rounded-lg flex flex-col bg-zinc-800 text-white justify-between'>
          <p>Me ayudó bastante!</p>

          <div className='flex flex-row justify-between'>
            <Link href={"/comments/2"} className='text-sm text-blue-500 hover:underline'>
              Ver detalle
            </Link>
            <Link href={"/notes/2"} className='text-sm text-blue-500 hover:underline'>
              Ver nota
            </Link>
          </div>
        </section>

                {/* Comentario 3 */}
        <section className='w-full h-40 my-8 p-6 rounded-lg flex flex-col bg-zinc-800 text-white justify-between'>
          <p>Excelente nota!</p>

          <div className='flex flex-row justify-between'>
            <Link href={"/comments/3"} className='text-sm text-blue-500 hover:underline'>
              Ver detalle
            </Link>
            <Link href={"/notes/3"} className='text-sm text-blue-500 hover:underline'>
              Ver nota
            </Link>
          </div>
        </section>

      </main>
    </div>
  );
}