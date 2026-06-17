import Image from "next/image";
import { InfinityLoader } from "@/components/ui/loader-13";

export function PublicLoading() {
  return (
    <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-slate-50 px-4">
      {/* Fondo suave */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-140px] h-80 w-80 -translate-x-1/2 rounded-full bg-blue-200/40 blur-3xl" />
        <div className="absolute bottom-[-160px] right-[-100px] h-96 w-96 rounded-full bg-indigo-200/40 blur-3xl" />
        <div className="absolute bottom-[-120px] left-[-100px] h-72 w-72 rounded-full bg-cyan-200/30 blur-3xl" />
      </div>

      {/* Card principal */}
      <section className="relative z-10 flex w-full max-w-md flex-col items-center rounded-3xl border border-slate-200 bg-white/85 px-8 py-10 text-center shadow-xl shadow-slate-200/70 backdrop-blur-xl">
        {/* Logo */}
        <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-slate-200 bg-white shadow-sm">
          <Image
            src="/images/Logo.png"
            alt="Reclútame"
            width={64}
            height={64}
            priority
            className="h-14 w-14 object-contain"
          />
        </div>

        {/* Loader 21st */}
        <div className="mt-8">
          <InfinityLoader
            size={86}
            className="[&>svg>path:first-child]:stroke-slate-200 [&>svg>path:last-child]:stroke-blue-600"
          />
        </div>
      </section>
    </main>
  );
}