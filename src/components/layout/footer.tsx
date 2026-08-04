export function Footer() {
  return (
    <footer className="border-t py-6 md:py-0 mt-auto">
      <div className="container mx-auto px-4 flex flex-col items-center justify-between gap-4 md:h-16 md:flex-row">
        <p className="text-balance text-center text-sm leading-loose text-muted-foreground md:text-left">
          Built for Smart Eats. Powered by Next.js and NestJS microservices.
        </p>
      </div>
    </footer>
  )
}
