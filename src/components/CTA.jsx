import { motion } from "framer-motion";

const TESTIMONIALS = [
  { name: "Marina S.", role: "Designer", text: "Em 3 semanas eu dobrei minha entrega usando IA." },
  { name: "Lucas M.", role: "Analista", text: "Consegui automatizar relatórios e economizar horas por semana." },
  { name: "João R.", role: "Freelancer", text: "Comecei a vender serviços com IA e fechei os primeiros clientes." }
];

const LOGOS = ["Nexora", "Veltrix", "BlueNova", "Quantia", "Orbit"];

export default function CTA() {
  return (
    <>
      <section className="border-y border-white/10 bg-slate-950/50 py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-300">Social proof</p>
              <h2 className="mt-2 text-3xl font-bold text-white">★ 4.9/5 de satisfação dos alunos</h2>
            </div>
            <p className="max-w-md text-sm text-slate-300">Mais de 4.200 alunos já aplicando IA em vendas, marketing, atendimento e operações.</p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {TESTIMONIALS.map((item, index) => (
              <motion.figure
                key={item.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.08 }}
                className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur"
              >
                <blockquote className="text-slate-200">“{item.text}”</blockquote>
                <figcaption className="mt-4 text-sm text-slate-400">
                  <span className="font-semibold text-white">{item.name}</span> · {item.role}
                </figcaption>
              </motion.figure>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 text-center sm:grid-cols-5">
            {LOGOS.map((logo) => (
              <div key={logo} className="rounded-xl border border-white/10 bg-slate-900/60 px-3 py-3 text-sm font-semibold text-slate-300">
                {logo}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="text-4xl font-bold text-white">Transforme conhecimento em resultados</h2>
          <p className="mt-3 text-slate-300">Últimas vagas com condições especiais para a próxima turma.</p>

          <form className="mx-auto mt-8 grid max-w-xl gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur md:grid-cols-[1fr_1fr_auto]">
            <input
              type="text"
              placeholder="Seu nome"
              className="rounded-xl border border-white/15 bg-slate-950/70 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-purple-400"
            />
            <input
              type="email"
              placeholder="Seu melhor e-mail"
              className="rounded-xl border border-white/15 bg-slate-950/70 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-purple-400"
            />
            <button
              type="submit"
              className="rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-5 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:brightness-110"
            >
              Quero entrar
            </button>
          </form>
          <p className="mt-3 text-xs text-amber-300">Oferta válida até o fechamento desta turma.</p>
        </div>
      </section>
    </>
  );
}
