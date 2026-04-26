import { motion } from "framer-motion";

const DIFFERENTIALS = [
  {
    title: "Aplicação imediata",
    description: "Cada aula termina com uma tarefa prática para aplicar no mesmo dia.",
    icon: "⚡"
  },
  {
    title: "Playbooks prontos",
    description: "Modelos, prompts e fluxos prontos para acelerar execução.",
    icon: "🧠"
  },
  {
    title: "Foco em resultado",
    description: "Metodologia orientada para produtividade, renda e posicionamento.",
    icon: "📈"
  },
  {
    title: "Suporte estratégico",
    description: "Direção prática para transformar conhecimento em entregas reais.",
    icon: "🤝"
  }
];

const BENEFITS = ["Automatize tarefas", "Gere renda", "Aumente produtividade", "Habilidades do futuro"];

export default function Features() {
  return (
    <>
      <section className="border-y border-white/10 bg-slate-950/30 py-16">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-center text-3xl font-bold text-white md:text-4xl">Diferenciais que aceleram sua evolução</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {DIFFERENTIALS.map((item, index) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                whileHover={{ y: -6, scale: 1.01 }}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-lg shadow-black/20 backdrop-blur"
              >
                <span className="text-2xl">{item.icon}</span>
                <h3 className="mt-3 text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-slate-950/50 to-slate-900/70 py-16">
        <div className="mx-auto grid max-w-6xl gap-6 px-6 md:grid-cols-4">
          {BENEFITS.map((item, index) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ y: -4 }}
              className="rounded-2xl border border-white/10 bg-slate-900/60 p-6 text-center shadow-lg shadow-purple-950/10 backdrop-blur"
            >
              <h3 className="text-lg font-semibold text-white">{item}</h3>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
