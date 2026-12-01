import { ContactDrawerLink } from "@/components/contact-drawer"

export function ContactCtaSection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="mx-auto max-w-3xl rounded-lg border border-border bg-secondary/5 p-8 text-center lg:p-12">
          <h2 className="mb-4 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Let&apos;s Talk About Your Next Move
          </h2>
          <p className="mb-8 text-lg text-muted-foreground leading-relaxed text-balance">
            Whether you are preparing a raise, structuring a transaction, or sharpening your strategy, our team is
            ready to help.
          </p>
          <ContactDrawerLink className="inline-flex h-11 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">
            Contact Us
          </ContactDrawerLink>
        </div>
      </div>
    </section>
  )
}
