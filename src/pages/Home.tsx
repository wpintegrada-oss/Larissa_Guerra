import { Link } from 'react-router-dom'
import { Home as HomeIcon, HeartHandshake, CalendarCheck, Check } from 'lucide-react'
const steps = [[CalendarCheck, 'Escolha o procedimento e a data'], [HomeIcon, 'Informe o endereço do atendimento'], [HeartHandshake, 'Receba o cuidado em casa']] as const
const pacotes = [
  { nome: 'Pacote 1 — Cuidado completo', preco: 'R$ 190 por sessão',
    itens: ['Banho assistido', 'Curativos', 'Massagens relaxantes', 'Vestimenta da cinta', 'Administração de medicação'] },
  { nome: 'Pacote 2 — Plantões 12 horas', preco: 'R$ 250 por plantão',
    itens: ['Banho assistido', 'Curativos', 'Exercícios e mobilização', 'Orientação alimentar', 'Aplicação de medicação (IM e EV)', 'Acompanhamento em clínicas'] },
  { nome: 'Pacote 3 — Plantões 24 horas', preco: 'R$ 480 por plantão',
    itens: ['Banho assistido', 'Curativos', 'Exercícios e mobilização', 'Orientação alimentar', 'Aplicação de medicação (IM e EV)', 'Acompanhamento em clínicas'] },
]
export default function Home() {
  return (<>
    <section className="bg-gradient-to-br from-bege to-nude"><div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-[1.3fr_1fr] md:py-24">
      <div><h1 className="font-serif text-5xl leading-[1.05] md:text-6xl">Seu cuidado, sua beleza e seu bem-estar no conforto da sua casa.</h1>
      <p className="mt-6 max-w-xl text-lg font-light">Atendimento domiciliar em enfermagem e estética, com cuidado humanizado, profissionalismo e atenção individualizada.</p>
      <div className="mt-10 flex flex-wrap gap-3"><a href="https://wa.me/5586999933860?text=Ol%C3%A1%2C%20Larissa!%20Vim%20pelo%20site%20e%20quero%20agendar%20um%20atendimento." target="_blank" rel="noreferrer" className="rounded-full bg-cacau px-7 py-3 text-white hover:bg-marrom">Agendar atendimento</a>
        <Link to="/sobre" className="rounded-full border border-cacau px-7 py-3 hover:bg-white/50">Conhecer a profissional</Link></div></div>
      <img src="/larissa.webp" alt="Larissa Guerra sorrindo, sentada à mesa" width={670} height={785} fetchPriority="high"
        className="mx-auto w-full max-w-sm rounded-t-[10rem] rounded-b-sm object-cover shadow-xl" /></div></section>
    <section className="mx-auto max-w-6xl px-5 pt-20"><h2 className="font-serif text-4xl">Como funciona o atendimento</h2>
      <ol className="mt-8 grid gap-6 md:grid-cols-3">{steps.map(([I, t], i) => <li key={i} className="rounded-sm border border-nude bg-white p-6"><I className="text-marrom" /><p className="mt-4">{t}</p></li>)}</ol></section>
    <section className="mx-auto max-w-6xl px-5 pt-20"><h2 className="font-serif text-4xl">Procedimentos em destaque</h2>
      <p className="mt-3 max-w-2xl">Pacotes de acompanhamento no pós-operatório de cirurgia plástica e massoterapia, sempre no conforto da sua casa.</p>
      <div className="mt-8 grid gap-6 md:grid-cols-3">{pacotes.map(p => (
        <article key={p.nome} className="flex flex-col rounded-sm border border-nude bg-white p-6">
          <h3 className="font-serif text-2xl">{p.nome}</h3>
          <ul className="mt-4 space-y-2 text-sm">{p.itens.map(s =>
            <li key={s} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-marrom" />{s}</li>)}</ul>
          <p className="mt-4"><strong className="font-serif text-2xl font-medium">{p.preco}</strong></p>
        </article>))}</div>
      <Link to="/procedimentos" className="mt-6 inline-block rounded-full bg-cacau px-7 py-3 text-white hover:bg-marrom">Ver pacotes e valores</Link></section>
  </>)
}
