import { siteConfig } from "@/config/site";

export default function Home() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-6 px-6 text-center">
      <h1 className="font-heading text-5xl font-bold tracking-tight text-deep-amethyst sm:text-7xl">
        {siteConfig.name}
      </h1>
      <p className="max-w-2xl text-balance text-lg leading-8 text-royal-purple sm:text-xl">
        {siteConfig.tagline}
      </p>
      <span className="rounded-full border border-amethyst/20 bg-white/50 px-4 py-2 text-sm font-medium text-amethyst">
        Website foundation ready
      </span>
    </main>
  );
}
