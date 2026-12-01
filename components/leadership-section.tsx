import Image from "next/image"
import Link from "next/link"

export function LeadershipSection() {
  return (
    <section className="border-y border-border bg-muted/30 py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="mx-auto h-[330px] w-[220px] overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-background to-muted shadow-sm md:h-[450px] md:w-[300px] lg:col-span-4">
            <Image src="/yazan.png" alt="Yazan al Homsi" width={300} height={450} className="h-full w-full object-cover" />
          </div>
          <div className="lg:col-span-8">
            <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-secondary">Leadership</p>
            <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Yazan al Homsi</h2>
            <p className="mt-2 text-sm text-muted-foreground md:text-base">
              Venture Capitalist | Strategic Investor | ESG Advocate
            </p>
            <div className="mt-6 space-y-4 leading-relaxed text-muted-foreground">
              <p>
                Yazan al Homsi is a venture capitalist and financial strategist whose career bridges the Middle East
                and North America, specializing in identifying and scaling transformative small-cap companies across
                sustainability, clean technology, and healthcare sectors.
              </p>
              <p>
                A CFA charterholder, he spent over a decade at PricewaterhouseCoopers (PwC) in the Middle East leading
                financial due diligence, M&amp;A advisory, and IPO preparations before founding Founders Round Capital
                in Vancouver and Catalyst Communications DMCC in Dubai.
              </p>
            </div>
            <div className="mt-6">
              <Link
                href="/about"
                className="inline-flex items-center text-sm font-medium text-secondary underline-offset-4 hover:underline"
              >
                Read the full story
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
