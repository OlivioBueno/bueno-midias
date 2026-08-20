'use client'
import { useState, useEffect, useRef } from 'react'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import {
  Calendar, Clock, CheckCircle2, Target, TrendingUp, Users,
  Sparkles, ShieldCheck, Award, ArrowRight, Loader2,
  Gem, Smile, Baby, Syringe, Quote, MapPin, Star, Rocket
} from 'lucide-react'

// ─────────────────────────────────────────────────────────────
// CONFIGURAÇÃO — troque pela URL do seu webhook (Zapier, Make,
// n8n, RD Station, etc.). Deixe vazio para apenas simular o envio.
// ─────────────────────────────────────────────────────────────
const WEBHOOK_URL = process.env.NEXT_PUBLIC_EVENTO_WEBHOOK_URL || ''

// Data/hora do evento (horário de Brasília, UTC-03:00)
const EVENTO_DATA = new Date('2026-09-02T19:00:00-03:00')

// classe utilitária de glassmorphism (vidro fosco)
const vidro = 'bg-white/5 backdrop-blur-xl border border-white/10'

const aprendizados = [
  {
    icon: Target,
    titulo: 'Atraia pacientes qualificados',
    texto: 'Como atrair pacientes qualificados usando anúncios online',
  },
  {
    icon: TrendingUp,
    titulo: 'Aumente sua ocupação',
    texto: 'A estratégia para aumentar sua taxa de ocupação sem depender de indicações',
  },
  {
    icon: Award,
    titulo: 'Destaque-se na região',
    texto: 'Como se destacar da concorrência na sua região',
  },
  {
    icon: Users,
    titulo: 'Converta seguidores',
    texto: 'O método validado para transformar seguidores em pacientes',
  },
]

const tiposClinicas = [
  { icon: Gem, nome: 'Clínicas de Implantes' },
  { icon: Smile, nome: 'Ortodontias' },
  { icon: Sparkles, nome: 'Estética Dental' },
  { icon: Baby, nome: 'Odontopediatria' },
  { icon: Syringe, nome: 'Harmonização Facial' },
]

const depoimentos = [
  {
    texto: 'Aumentei 40% dos agendamentos em 2 meses',
    autor: 'Dra. Maria',
    cidade: 'São Paulo',
    iniciais: 'M',
  },
  {
    texto: 'Finalmente parei de depender só de indicações',
    autor: 'Dr. João',
    cidade: 'Rio de Janeiro',
    iniciais: 'J',
  },
  {
    texto: 'Minha agenda está lotada 3 semanas à frente',
    autor: 'Dra. Ana',
    cidade: 'Belo Horizonte',
    iniciais: 'A',
  },
]

const estatisticas = [
  { valor: 5, prefixo: 'R$ ', sufixo: 'M+', label: 'Gerenciados em anúncios' },
  { valor: 40, sufixo: '%', label: 'Mais agendamentos' },
  { valor: 30, sufixo: ' dias', label: 'Para lotar a agenda' },
  { valor: 100, sufixo: '+', label: 'Clínicas impactadas' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: 'easeOut' },
  }),
}

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8, ease: 'easeOut' } },
}

export default function EventoDentistas() {
  const [form, setForm] = useState({ nome: '', email: '', whatsapp: '', clinica: '' })
  const [status, setStatus] = useState('idle') // idle | loading | success | error

  // parallax suave do fundo conforme o scroll
  const { scrollY } = useScroll()
  const yBlob1 = useTransform(scrollY, [0, 1200], [0, 180])
  const yBlob2 = useTransform(scrollY, [0, 1200], [0, -160])
  const yBlob3 = useTransform(scrollY, [0, 1500], [0, 120])

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')

    try {
      if (WEBHOOK_URL) {
        const res = await fetch(WEBHOOK_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...form,
            evento: 'Evento Dentistas - 02/09',
            origem: 'landing-page-evento-dentistas',
            data_inscricao: new Date().toISOString(),
          }),
        })
        if (!res.ok) throw new Error('Falha no envio')
      } else {
        // Sem webhook configurado: simula o envio
        await new Promise((r) => setTimeout(r, 900))
      }
      setStatus('success')
    } catch (err) {
      setStatus('error')
    }
  }

  return (
    <main className="relative min-h-screen bg-dark-900 text-white overflow-x-hidden">
      {/* ── FUNDO DECORATIVO COM PARALLAX ── */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 cyber-grid opacity-50" />
        {/* brilho radial central do topo */}
        <div className="absolute inset-x-0 top-0 h-[600px] bg-[radial-gradient(60%_100%_at_50%_0%,rgba(37,99,235,0.22),transparent_70%)]" />
        {/* blobs em parallax */}
        <motion.div style={{ y: yBlob1 }} className="absolute -top-40 -right-40 w-[520px] h-[520px] bg-cyber-primary/25 rounded-full blur-[130px]" />
        <motion.div style={{ y: yBlob2 }} className="absolute top-[40%] -left-52 w-[480px] h-[480px] bg-cyber-accent/15 rounded-full blur-[130px]" />
        <motion.div style={{ y: yBlob3 }} className="absolute bottom-0 right-[10%] w-[420px] h-[420px] bg-cyber-secondary/15 rounded-full blur-[130px]" />
        {/* anéis decorativos */}
        <div className="absolute top-24 left-8 w-64 h-64 rounded-full border border-cyber-primary/10" />
        <div className="absolute top-32 left-16 w-40 h-40 rounded-full border border-cyber-primary/10" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 py-10 sm:py-16">

        {/* ── BADGE PÚBLICO ── */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="flex justify-center"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyber-primary/40 bg-cyber-primary/10 text-sm font-medium text-cyber-accent">
            <Sparkles size={16} />
            Exclusivo para Dentistas
          </span>
        </motion.div>

        {/* ── HERO ── */}
        <section className="text-center mt-8 mb-16">
          <motion.h1
            custom={1}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight"
          >
            Descubra Como{' '}
            <span className="gradient-text">Lotar a Agenda</span> da Sua
            Clínica Odontológica em{' '}
            <span className="gradient-text">30 Dias</span>
          </motion.h1>

          <motion.p
            custom={2}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-6 text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto"
          >
            Evento online e gratuito exclusivo para dentistas que querem
            <span className="text-white font-semibold"> mais pacientes todos os meses</span>.
          </motion.p>

          {/* DATA EM DESTAQUE */}
          <motion.div
            custom={3}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className={`mt-9 inline-flex flex-col sm:flex-row items-center gap-4 sm:gap-6 px-8 py-5 rounded-2xl ${vidro} animate-glow`}
          >
            <div className="flex items-center gap-3">
              <Calendar className="text-cyber-accent" size={28} />
              <div className="text-left">
                <p className="text-xs uppercase tracking-widest text-gray-400">Data</p>
                <p className="text-xl sm:text-2xl font-bold">02 de Setembro</p>
              </div>
            </div>
            <div className="hidden sm:block w-px h-10 bg-cyber-primary/30" />
            <div className="flex items-center gap-3">
              <Clock className="text-cyber-accent" size={28} />
              <div className="text-left">
                <p className="text-xs uppercase tracking-widest text-gray-400">Horário</p>
                <p className="text-xl sm:text-2xl font-bold">19h — Ao Vivo</p>
              </div>
            </div>
          </motion.div>

          {/* CONTADOR REGRESSIVO */}
          <motion.div
            custom={4}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            <ContadorRegressivo />
          </motion.div>

          {/* CTA HERO */}
          <motion.div
            custom={5}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-9"
          >
            <motion.a
              href="#inscricao"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-9 py-4 rounded-full font-bold text-base bg-gradient-to-r from-cyber-primary to-cyber-secondary shadow-lg shadow-cyber-primary/30"
            >
              QUERO PARTICIPAR
              <ArrowRight size={20} />
            </motion.a>
          </motion.div>
        </section>

        {/* ── ESTATÍSTICAS (números animados) ── */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeIn}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-24"
        >
          {estatisticas.map((s, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              className={`rounded-2xl ${vidro} p-6 text-center card-hover`}
            >
              <div className="text-3xl sm:text-4xl font-extrabold gradient-text tabular-nums">
                <NumeroAnimado valor={s.valor} prefixo={s.prefixo} sufixo={s.sufixo} />
              </div>
              <p className="mt-2 text-sm text-gray-400">{s.label}</p>
            </motion.div>
          ))}
        </motion.section>

        {/* ── GRID: APRENDIZADOS + FORM ── */}
        <div className="grid lg:grid-cols-2 gap-10 items-start mb-24">

          {/* O QUE VOCÊ VAI APRENDER */}
          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
          >
            <h2 className="text-2xl sm:text-3xl font-bold mb-6">
              O que você vai <span className="gradient-text">aprender</span>
            </h2>
            <ul className="space-y-4">
              {aprendizados.map((item, i) => (
                <motion.li
                  key={i}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  whileHover={{ x: 6 }}
                  className={`flex items-start gap-4 p-4 rounded-xl ${vidro} card-hover`}
                >
                  <span className="shrink-0 grid place-items-center w-12 h-12 rounded-xl bg-gradient-to-br from-cyber-primary to-cyber-secondary shadow-lg shadow-cyber-primary/30">
                    <item.icon size={22} />
                  </span>
                  <div>
                    <p className="font-semibold">{item.titulo}</p>
                    <p className="text-gray-300 leading-relaxed text-sm mt-0.5">{item.texto}</p>
                  </div>
                </motion.li>
              ))}
            </ul>

            {/* SOBRE O APRESENTADOR */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className={`mt-8 p-6 rounded-2xl ${vidro}`}
            >
              <div className="flex items-center gap-5">
                {/* foto placeholder com borda azul e glow */}
                <div className="relative shrink-0">
                  <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-cyber-primary to-cyber-accent blur-md opacity-70" />
                  <div className="relative grid place-items-center w-20 h-20 rounded-full bg-dark-800 border-2 border-cyber-accent overflow-hidden">
                    <span className="text-2xl font-extrabold gradient-text">OB</span>
                  </div>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-cyber-accent">Apresentador</p>
                  <h3 className="text-xl font-bold">Olívio Bueno</h3>
                  <p className="text-sm text-gray-400 flex items-center gap-1.5 mt-0.5">
                    <Star size={14} className="text-cyber-accent" />
                    Especialista em marketing odontológico
                  </p>
                </div>
              </div>
              <p className="mt-4 text-gray-300 leading-relaxed">
                Especialista em marketing digital para clínicas odontológicas,
                com mais de <span className="text-white font-semibold">R$ 5 milhões
                gerenciados em anúncios</span>.
              </p>
            </motion.div>
          </motion.section>

          {/* FORMULÁRIO DE CAPTURA */}
          <motion.section
            id="inscricao"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="lg:sticky lg:top-8"
          >
            <div className="relative rounded-2xl p-[1.5px] bg-gradient-to-br from-cyber-primary via-cyber-accent to-cyber-secondary shadow-2xl shadow-cyber-primary/20">
              <div className="rounded-2xl bg-dark-800/90 backdrop-blur-xl p-7 sm:p-8">
                {status === 'success' ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="text-center py-8"
                  >
                    <div className="grid place-items-center w-16 h-16 mx-auto rounded-full bg-cyber-primary/15 text-cyber-accent mb-5">
                      <CheckCircle2 size={40} />
                    </div>
                    <h3 className="text-2xl font-bold mb-3">Inscrição confirmada! 🎉</h3>
                    <p className="text-gray-300 leading-relaxed">
                      Sua vaga no evento do dia <span className="text-white font-semibold">02 de
                      Setembro às 19h</span> está garantida. Enviaremos o link de
                      acesso pelo seu e-mail e WhatsApp.
                    </p>
                    <p className="mt-4 text-sm text-gray-500">
                      Fique de olho na sua caixa de entrada e no WhatsApp.
                    </p>
                  </motion.div>
                ) : (
                  <>
                    <div className="text-center mb-6">
                      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/15 text-red-300 text-xs font-semibold uppercase tracking-wide">
                        Vagas limitadas
                      </span>
                      <h2 className="text-2xl font-bold mt-4">Garanta sua vaga gratuita</h2>
                      <p className="text-gray-400 text-sm mt-1">
                        Preencha os dados para se inscrever
                      </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                      <Campo
                        label="Nome completo"
                        name="nome"
                        value={form.nome}
                        onChange={handleChange}
                        placeholder="Seu nome"
                        type="text"
                      />
                      <Campo
                        label="Email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="seu@email.com"
                        type="email"
                      />
                      <Campo
                        label="WhatsApp"
                        name="whatsapp"
                        value={form.whatsapp}
                        onChange={handleChange}
                        placeholder="(00) 00000-0000"
                        type="tel"
                      />
                      <Campo
                        label="Nome da clínica"
                        name="clinica"
                        value={form.clinica}
                        onChange={handleChange}
                        placeholder="Sua clínica"
                        type="text"
                      />

                      {status === 'error' && (
                        <p className="text-sm text-red-400 text-center">
                          Ocorreu um erro ao enviar. Tente novamente.
                        </p>
                      )}

                      <motion.button
                        type="submit"
                        disabled={status === 'loading'}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full flex items-center justify-center gap-2 py-4 rounded-xl font-bold text-base bg-gradient-to-r from-cyber-primary to-cyber-secondary shadow-lg shadow-cyber-primary/30 disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        {status === 'loading' ? (
                          <>
                            <Loader2 size={20} className="animate-spin" />
                            Enviando...
                          </>
                        ) : (
                          <>
                            QUERO PARTICIPAR
                            <ArrowRight size={20} />
                          </>
                        )}
                      </motion.button>

                      <p className="flex items-center justify-center gap-2 text-xs text-gray-500 pt-1">
                        <ShieldCheck size={14} />
                        Seus dados estão seguros. Sem spam.
                      </p>
                    </form>
                  </>
                )}
              </div>
            </div>
          </motion.section>
        </div>

        {/* ── PROVA SOCIAL: TIPOS DE CLÍNICAS ── */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeIn}
          className="mb-24"
        >
          <motion.h2 variants={fadeUp} className="text-2xl sm:text-3xl font-bold text-center">
            Clínicas que já usam <span className="gradient-text">Marketing Digital</span> para atrair pacientes
          </motion.h2>
          <motion.p variants={fadeUp} className="text-gray-400 text-center mt-3 max-w-xl mx-auto">
            Não importa a sua especialidade — o método se adapta ao seu tipo de clínica.
          </motion.p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5 mt-10">
            {tiposClinicas.map((c, i) => (
              <motion.div
                key={i}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                whileHover={{ y: -8, scale: 1.03 }}
                className={`rounded-2xl ${vidro} p-6 flex flex-col items-center text-center gap-3 card-hover`}
              >
                <span className="grid place-items-center w-14 h-14 rounded-2xl bg-gradient-to-br from-cyber-primary/30 to-cyber-secondary/10 border border-cyber-primary/30 text-cyber-accent">
                  <c.icon size={26} />
                </span>
                <p className="text-sm font-semibold leading-tight">{c.nome}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* ── DEPOIMENTOS ── */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeIn}
          className="mb-24"
        >
          <motion.h2 variants={fadeUp} className="text-2xl sm:text-3xl font-bold text-center">
            O que os <span className="gradient-text">dentistas</span> estão dizendo
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-6 mt-10">
            {depoimentos.map((d, i) => (
              <motion.figure
                key={i}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                whileHover={{ y: -8 }}
                className={`relative rounded-2xl ${vidro} p-7 card-hover`}
              >
                <Quote size={40} className="text-cyber-primary/30 absolute top-5 right-5" />
                {/* estrelas */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} size={16} className="text-cyber-accent fill-cyber-accent" />
                  ))}
                </div>
                <blockquote className="text-lg font-medium leading-relaxed">
                  “{d.texto}”
                </blockquote>
                <figcaption className="flex items-center gap-3 mt-6 pt-5 border-t border-white/10">
                  <span className="grid place-items-center w-11 h-11 rounded-full bg-gradient-to-br from-cyber-primary to-cyber-secondary font-bold">
                    {d.iniciais}
                  </span>
                  <div>
                    <p className="font-semibold">{d.autor}</p>
                    <p className="text-sm text-gray-400 flex items-center gap-1">
                      <MapPin size={13} className="text-cyber-accent" />
                      {d.cidade}
                    </p>
                  </div>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </motion.section>

        {/* ── CTA FINAL / URGÊNCIA ── */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="relative text-center py-16 px-6 rounded-3xl overflow-hidden mb-6"
        >
          {/* fundo decorativo do CTA */}
          <div className="absolute inset-0 bg-gradient-to-br from-cyber-primary/20 via-cyber-secondary/10 to-transparent" />
          <div className={`absolute inset-0 ${vidro} rounded-3xl`} />
          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/15 text-red-300 text-sm font-semibold mb-6">
              <Rocket size={16} />
              Vagas limitadas
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold">
              As vagas são <span className="gradient-text">limitadas</span>
            </h2>
            <p className="mt-3 text-gray-300 max-w-xl mx-auto">
              Não fique de fora. Garanta agora seu lugar no evento ao vivo e
              comece a lotar a agenda da sua clínica.
            </p>
            <motion.a
              href="#inscricao"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 mt-8 px-9 py-4 rounded-full font-bold text-base bg-gradient-to-r from-cyber-primary to-cyber-secondary shadow-lg shadow-cyber-primary/30"
            >
              QUERO PARTICIPAR
              <ArrowRight size={20} />
            </motion.a>
          </div>
        </motion.section>

        <footer className="text-center text-sm text-gray-600 pt-10 border-t border-dark-600/40 mt-10">
          © {new Date().getFullYear()} Bueno Mídias · Evento online e gratuito
        </footer>
      </div>
    </main>
  )
}

// Número com contagem animada ao entrar na viewport
function NumeroAnimado({ valor, prefixo = '', sufixo = '', duracao = 1600 }) {
  const ref = useRef(null)
  const emVista = useInView(ref, { once: true, amount: 0.5 })
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!emVista) return
    let raf
    let inicio
    const passo = (t) => {
      if (inicio === undefined) inicio = t
      const p = Math.min((t - inicio) / duracao, 1)
      const eased = 1 - Math.pow(1 - p, 3) // ease-out cubic
      setN(Math.round(valor * eased))
      if (p < 1) raf = requestAnimationFrame(passo)
    }
    raf = requestAnimationFrame(passo)
    return () => cancelAnimationFrame(raf)
  }, [emVista, valor, duracao])

  return (
    <span ref={ref}>
      {prefixo}{n}{sufixo}
    </span>
  )
}

// Contador regressivo até a data do evento
function ContadorRegressivo() {
  const calcular = () => {
    const diff = EVENTO_DATA.getTime() - Date.now()
    if (diff <= 0) return null
    return {
      dias: Math.floor(diff / 86400000),
      horas: Math.floor((diff / 3600000) % 24),
      minutos: Math.floor((diff / 60000) % 60),
      segundos: Math.floor((diff / 1000) % 60),
    }
  }

  // null no 1º render (SSR) para evitar mismatch de hidratação
  const [tempo, setTempo] = useState(null)

  useEffect(() => {
    setTempo(calcular())
    const id = setInterval(() => setTempo(calcular()), 1000)
    return () => clearInterval(id)
  }, [])

  // Evento já começou / passou
  if (tempo === null && typeof window !== 'undefined' && EVENTO_DATA.getTime() - Date.now() <= 0) {
    return (
      <p className="mt-4 text-cyber-accent font-semibold animate-glow">
        🔴 O evento está ao vivo agora!
      </p>
    )
  }

  const unidades = [
    { valor: tempo?.dias, label: 'Dias' },
    { valor: tempo?.horas, label: 'Horas' },
    { valor: tempo?.minutos, label: 'Min' },
    { valor: tempo?.segundos, label: 'Seg' },
  ]

  return (
    <div className="mt-8">
      <p className="text-xs uppercase tracking-widest text-gray-400 mb-3">
        O evento começa em
      </p>
      <div className="flex justify-center gap-3 sm:gap-4">
        {unidades.map((u) => (
          <div
            key={u.label}
            className={`w-[70px] sm:w-20 py-3 rounded-xl ${vidro}`}
          >
            <div className="text-2xl sm:text-3xl font-extrabold tabular-nums gradient-text">
              {tempo === null ? '--' : String(u.valor).padStart(2, '0')}
            </div>
            <div className="text-[10px] sm:text-xs uppercase tracking-wide text-gray-400 mt-1">
              {u.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// Campo de formulário reutilizável
function Campo({ label, name, value, onChange, placeholder, type }) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-gray-300 mb-1.5">{label}</span>
      <input
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required
        className="w-full px-4 py-3 rounded-xl bg-dark-900 border border-dark-600 text-white placeholder-gray-500 outline-none transition focus:border-cyber-primary focus:ring-2 focus:ring-cyber-primary/30"
      />
    </label>
  )
}
