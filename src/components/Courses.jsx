import { motion } from "framer-motion";

const TOOLS = ["ChatGPT", "Claude", "Gemini", "Copilot", "Midjourney", "Canva", "Notion AI"];
const COURSES = ["IA para produtividade", "Automação com IA", "Renda com IA"];

export default function Courses() {
  return (
    <>
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <h2 className="text-3xl font-bold text-white">Ferramentas de IA</h2>
          <p className="mt-2 text-slate-400">Aprenda as principais ferramentas em um só lugar</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm">
            {TOOLS.map((tool, index) => (
              <motion.div
                key={tool}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.28, delay: index * 0.04 }}
                whileHover={{ scale: 1.04, y: -2 }}
                className="rounded-xl border border-slate-700/80 bg-slate-900/60 px-5 py-3 text-slate-100 backdrop-blur transition hover:border-purple-400/80 hover:shadow-lg hover:shadow-purple-900/30"
              >
                {tool}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-center text-3xl font-bold text-white">Cursos</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {COURSES.map((course, index) => (
              <motion.article
                key={course}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.08 }}
                whileHover={{ y: -6, scale: 1.01 }}
                className="rounded-2xl border border-white/10 bg-slate-900/60 p-6 backdrop-blur-xl transition hover:border-purple-400/70 hover:shadow-2xl hover:shadow-purple-900/25"
              >
                <h3 className="text-xl font-semibold text-white">{course}</h3>
                <p className="mt-2 text-slate-400">Aprenda de forma prática, com projetos e templates.</p>
                <button className="mt-4 rounded-lg border border-purple-400/40 px-4 py-2 text-sm font-semibold text-purple-300 transition hover:bg-purple-500/10">
                  Saiba mais
                </button>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
