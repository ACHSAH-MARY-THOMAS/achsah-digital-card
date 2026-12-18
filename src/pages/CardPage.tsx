import { CardActions } from '../components/CardActions'
import { FlipCard } from '../components/FlipCard'
import { useToast } from '../hooks/useToast'

export function CardPage() {
  const { text, notify } = useToast()

  return (
    <>
      <main className="flex min-h-svh flex-col items-center justify-center gap-4 px-4 py-4">
        <FlipCard />
        <CardActions notify={notify} />
      </main>
      <div
        role="status"
        className="pointer-events-none fixed inset-x-4 bottom-[max(1.5rem,env(safe-area-inset-bottom))] z-50 flex justify-center"
      >
        {text && (
          <p className="max-w-full rounded-xl bg-white px-5 py-3 font-semibold break-words text-night shadow-lg">
            {text}
          </p>
        )}
      </div>
    </>
  )
}
