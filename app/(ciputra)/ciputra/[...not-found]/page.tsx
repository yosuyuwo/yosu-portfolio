import Link from "next/link"

export default function CiputraNotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col justify-center gap-4 px-5">
      <h1 className="font-serif text-4xl font-normal tracking-[-0.025em]">
        This page doesn&apos;t exist
      </h1>
      <p className="text-muted-foreground">
        Head back to the class and pick up where you left off.
      </p>
      <Link
        href="/"
        className="font-medium text-brand underline-offset-4 hover:underline"
      >
        Go to the class
      </Link>
    </main>
  )
}
