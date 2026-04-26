import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center px-6 pt-28 pb-14 md:pt-24">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-7"
        >
          <p className="inline-flex rounded-full border border-purple-400/40 bg-purple-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-purple-300 backdrop-blur">
            Método atualizado em 2026
          </p>

          <h1 className="text-balance text-4xl font-black leading-[1.05] text-white sm:text-5xl lg:text-6xl xl:text-7xl">
            O FUTURO NÃO ESPERA.
            <span className="mt-2 block bg-gradient-to-r from-purple-300 via-fuchsia-200 to-cyan-300 bg-clip-text text-transparent">
              Quem não usa IA, fica para trás.
            </span>
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Aprenda a aplicar IA no seu trabalho em poucas semanas com aulas práticas, automações prontas e
            estratégia para gerar resultados reais.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.98 }}
              animate={{ boxShadow: ["0 0 0px rgba(139,92,246,0.1)", "0 0 28px rgba(139,92,246,0.65)", "0 0 0px rgba(59,130,246,0.15)"] }}
              transition={{ duration: 2.8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              className="rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 px-8 py-4 text-sm font-bold uppercase tracking-wide text-white shadow-lg shadow-purple-900/40"
            >
              Começar agora
            </motion.button>

            <span className="text-sm text-slate-400">+4.200 alunos aplicando IA no dia a dia</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
          className="relative"
        >
          <motion.div
            animate={{ y: [0, -10, 0], rotate: [0, 1.2, 0] }}
            transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            className="relative rounded-3xl border border-white/15 bg-white/10 p-5 shadow-2xl shadow-purple-950/40 backdrop-blur-xl"
          >
            <div className="absolute -top-14 -right-12 h-36 w-36 rounded-full bg-purple-500/30 blur-3xl" />
            <div className="absolute -bottom-14 -left-12 h-40 w-40 rounded-full bg-blue-500/20 blur-3xl" />
            <div className="relative space-y-4 rounded-2xl border border-white/15 bg-slate-950/70 p-6">
              <div className="flex items-center justify-between text-sm text-slate-300">
                <span>Dashboard IA</span>
                <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-emerald-300">Online</span>
              </div>
              <div className="space-y-3">
                {[82, 64, 91].map((value) => (
                  <div key={value} className="space-y-2">
                    <div className="h-2 rounded-full bg-white/10">
                      <div style={{ width: `${value}%` }} className="h-full rounded-full bg-gradient-to-r from-purple-500 to-cyan-400" />
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-sm text-slate-400">Produtividade média: +37% após 14 dias de aplicação.</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
