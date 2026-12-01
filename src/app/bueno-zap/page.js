import { Plus_Jakarta_Sans } from 'next/font/google'
import styles from './bueno-zap.module.css'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-jakarta',
  adjustFontFallback: false,
})

export const metadata = {
  title: 'Bueno Zap — Venda mais pelo WhatsApp, com a API oficial',
  description: 'Recupere carrinhos e boletos, responda todo lead na hora, distribua entre suas vendedoras e acompanhe cada cliente. WhatsApp com a API oficial, sem risco de banimento.',
  alternates: { canonical: 'https://buenomidias.com.br/bueno-zap' },
  openGraph: {
    title: 'Bueno Zap — Venda mais pelo WhatsApp',
    description: 'Recuperação de vendas, rodízio de leads, CRM e automações no WhatsApp com a API oficial.',
    type: 'website',
  },
}

export default function BuenoZap() {
  return (
    <div className={`${styles.page} ${jakarta.variable}`}>
      <header className={styles.top}>
        <div className={styles.wrap}>
          <a className={styles.logo} href="#"><i>BZ</i>Bueno Zap</a>
          <nav>
            <a href="#recursos">Recursos</a>{' '}
            <a href="#como-funciona">Como funciona</a>{' '}
            <a href="#preco">Preço</a>{' '}
            <a href="#duvidas">Dúvidas</a>
          </nav>
        </div>
      </header>

      {/* ATENÇÃO */}
      <section className={styles.hero}>
        <div className={styles.wrap}>
          <div>
            <span className={styles.badge}><b></b> WhatsApp com a API oficial da Meta</span>
            <h1>Pare de perder vendas <em>no WhatsApp.</em></h1>
            <p className={styles.lead}>O Bueno Zap responde todo lead na hora, recupera carrinhos e boletos sozinho, distribui os contatos entre as suas vendedoras e mostra quem comprou. Tudo no WhatsApp da sua empresa, sem risco de bloqueio.</p>
            <div className={styles.ctas}>
              <a className={styles.btn} href="https://wa.me/5511969107843?text=Ol%C3%A1!%20Quero%20conhecer%20o%20Bueno%20Zap." target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.9-2.8-1.2-4.6-4.1-4.7-4.3-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.7-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3z" /></svg>
                Quero vender mais
              </a>
              <a className={`${styles.btn} ${styles.ghost}`} href="#recursos">Ver como funciona</a>
            </div>
            <div className={styles.trust}>
              <span>API oficial</span><span>Hotmart, Kiwify e Eduzz</span><span>Continue usando o celular</span>
            </div>
          </div>

          <div className={styles.phone} aria-hidden="true">
            <div className={styles.screen}>
              <div className={styles['chat-head']}><div className={styles.av}>LJ</div><div><strong>Loja da Ana</strong><small>conta comercial</small></div></div>
              <div className={styles.msgs}>
                <div className={`${styles.m} ${styles.out}`}><span className={styles.tag}>Recuperação de carrinho</span><br />Oi, Juliana! Vi que você parou na finalização do <b>Curso Fotografia com Celular</b>. Ficou alguma dúvida? 😊<time>10:02</time></div>
                <div className={`${styles.m} ${styles.in}`}>Fiquei na dúvida se dá pra parcelar<time>10:05</time></div>
                <div className={`${styles.m} ${styles.out}`}>Dá sim! Em até 12x no cartão. Te mando o link de novo 👇<time>10:05</time></div>
                <div className={`${styles.m} ${styles.out}`}>🔗 Finalizar minha compra<time>10:05</time></div>
                <div className={styles.sale}>💰 Compra aprovada · R$ 297,00</div>
                <div className={`${styles.m} ${styles.out}`}><span className={styles.tag}>Pós-compra</span><br />Bem-vinda, Juliana! 🎉 Seu acesso já foi liberado. Você recebeu?<time>10:09</time></div>
                <div className={styles.chips}><span>Recebi ✅</span><span>Não recebi</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTERESSE */}
      <section className={styles.pain}>
        <div className={styles.wrap}>
          <span className={styles.eyebrow}>O problema</span>
          <h2>Você paga pelo clique. E deixa a venda escapar no WhatsApp.</h2>
          <p className={styles.lead}>O anúncio funciona, o lead chama, mas a venda se perde no caminho. Reconhece algum destes?</p>
          <div className={styles['pain-grid']}>
            <div className={styles['pain-card']}><div className={styles.ic}>⏳</div><h3>Lead esperando resposta</h3><p>Ele chama às 22h, recebe resposta no dia seguinte e já comprou do concorrente.</p></div>
            <div className={styles['pain-card']}><div className={styles.ic}>🛒</div><h3>Carrinho e boleto esquecidos</h3><p>Gente que já quis comprar, gerou o boleto ou parou no checkout, e ninguém chamou de volta.</p></div>
            <div className={styles['pain-card']}><div className={styles.ic}>🚫</div><h3>Número bloqueado</h3><p>Ferramenta não oficial, disparo em massa e, de uma hora para outra, o número da empresa some.</p></div>
            <div className={styles['pain-card']}><div className={styles.ic}>🤹</div><h3>Equipe sem organização</h3><p>Uma vendedora com 40 conversas, outra parada. Lead sem dono, sem histórico, sem retorno.</p></div>
            <div className={styles['pain-card']}><div className={styles.ic}>📉</div><h3>Anúncio otimizando errado</h3><p>A venda acontece no WhatsApp e a Meta nunca fica sabendo. O algoritmo continua buscando quem não compra.</p></div>
            <div className={styles['pain-card']}><div className={styles.ic}>🙋</div><h3>Cliente abandonado depois da compra</h3><p>Sem boas-vindas, sem acompanhamento. Mais pedidos de reembolso e menos recompra.</p></div>
          </div>
          <p className={styles.closing}>Cada um desses buracos é <span>dinheiro que você já pagou para atrair</span> e não recebeu.</p>
        </div>
      </section>

      {/* DESEJO */}
      <section className={styles.features} id="recursos">
        <div className={styles.wrap}>
          <span className={styles.eyebrow}>A solução</span>
          <h2>Um WhatsApp que trabalha para vender, 24 horas por dia.</h2>
          <p className={styles.lead}>O Bueno Zap junta automação, CRM e equipe no mesmo lugar, com o número oficial da sua empresa.</p>

          <div className={styles['feat-grid']}>
            <div className={`${styles.feat} ${styles.big}`}>
              <div>
                <div className={styles.ic}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5" /></svg></div>
                <h3 style={{ fontSize: '24px' }}>Recuperação automática de vendas</h3>
                <p>Conectado à Hotmart, Kiwify e Eduzz, o Bueno Zap percebe na hora o carrinho abandonado, o boleto ou Pix gerado e a compra recusada, e chama a pessoa no WhatsApp com a mensagem certa. Quando ela compra, a recuperação para sozinha.</p>
                <p className={styles.gain} style={{ color: 'var(--lime)' }}>→ Vendas que hoje ficam na mesa voltam para o caixa.</p>
              </div>
              <div className={styles.flow}>
                <div><b>Agora</b>Carrinho abandonado: mensagem com o link de volta</div>
                <div><b>+1 dia</b>Boleto gerado: lembrete com a linha digitável</div>
                <div><b>Compra</b>Recuperação para e entra o pós-compra</div>
                <div><b>+5 dias</b>Pedido de avaliação do atendimento</div>
              </div>
            </div>

            <div className={styles.feat}>
              <div className={styles.ic}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 6h16M4 12h10M4 18h6" /><circle cx="18" cy="16" r="3" /></svg></div>
              <h3>Sequências com botões</h3>
              <p>Boas-vindas, onboarding, lembretes e follow-up com botões de resposta. O fluxo segue o caminho que o cliente escolhe.</p>
              <p className={styles.gain}>→ Atendimento de primeira sem ninguém digitar.</p>
            </div>
            <div className={styles.feat}>
              <div className={styles.ic}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="9" cy="8" r="3" /><circle cx="17" cy="10" r="2.5" /><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M14 20c.3-2.4 2-4 4-4 2.2 0 3 1.6 3 4" /></svg></div>
              <h3>Rodízio de leads</h3>
              <p>Os leads são distribuídos entre as vendedoras no peso que você escolher, de forma justa e automática, com métricas de quem atende melhor.</p>
              <p className={styles.gain}>→ Nenhum lead sem dono.</p>
            </div>
            <div className={styles.feat}>
              <div className={styles.ic}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="5" height="16" rx="1.5" /><rect x="10" y="4" width="5" height="11" rx="1.5" /><rect x="17" y="4" width="4" height="7" rx="1.5" /></svg></div>
              <h3>CRM e conversas num lugar só</h3>
              <p>Funil de vendas, etiquetas, histórico de compras e todas as conversas da equipe no mesmo painel, no computador ou no celular.</p>
              <p className={styles.gain}>→ Você sabe em que pé está cada cliente.</p>
            </div>
            <div className={styles.feat}>
              <div className={styles.ic}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3l2.5 5 5.5.8-4 3.9.9 5.5L12 15.7 7.1 18.2l.9-5.5-4-3.9 5.5-.8z" /></svg></div>
              <h3>Atendente com IA</h3>
              <p>Uma assistente treinada com as informações do seu negócio tira dúvidas a qualquer hora e passa para a equipe quando precisa.</p>
              <p className={styles.gain}>→ Lead respondido até de madrugada.</p>
            </div>
            <div className={styles.feat}>
              <div className={styles.ic}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 11l15-6v14L3 13z" /><path d="M7 13v5h3" /></svg></div>
              <h3>Campanhas para a sua base</h3>
              <p>Lançamento, promoção ou aviso importante enviados para quem já é seu contato, com modelos aprovados pela Meta.</p>
              <p className={styles.gain}>→ Mais vendas da base que você já tem.</p>
            </div>
            <div className={styles.feat}>
              <div className={styles.ic}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 17l6-6 4 4 8-8" /><path d="M15 7h6v6" /></svg></div>
              <h3>Anúncios mais inteligentes</h3>
              <p>Cada venda que acontece no WhatsApp volta para a Meta pela Conversions API. O algoritmo aprende quem compra de verdade.</p>
              <p className={styles.gain}>→ Seu tráfego pago otimizando para venda.</p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.how} id="como-funciona">
        <div className={styles.wrap}>
          <span className={styles.eyebrow}>Como funciona</span>
          <h2>Do primeiro contato ao WhatsApp vendendo.</h2>
          <div className={styles.steps}>
            <div className={styles.step}><h3>Conectamos o seu número</h3><p>Você usa o número que já tem. No modo Coexistência, ele continua funcionando no app WhatsApp Business do seu celular.</p></div>
            <div className={styles.step}><h3>Montamos as automações</h3><p>Ligamos a sua plataforma de vendas e configuramos a recuperação, o pós-compra e o rodízio da equipe com você.</p></div>
            <div className={styles.step}><h3>Você acompanha as vendas</h3><p>Painel com conversas, funil, recuperações e o desempenho de cada vendedora. Você só cuida de atender e vender.</p></div>
          </div>
        </div>
      </section>

      <section className={styles.safe}>
        <div className={styles.wrap}>
          <div>
            <span className={styles.eyebrow}>Segurança</span>
            <h2>API oficial. Seu número protegido.</h2>
            <p className={styles.lead}>Ferramentas que simulam o WhatsApp Web violam as regras da Meta e colocam o número da empresa em risco. O Bueno Zap usa a API oficial do WhatsApp, o mesmo caminho das grandes marcas.</p>
            <ul className={styles.checks}>
              <li>Mensagens de marketing e lembretes com modelos aprovados pela Meta</li>
              <li>O nome da sua empresa aparece na conversa, como conta comercial</li>
              <li>Botões de resposta, listas e links que só a API oficial permite</li>
              <li>Os custos das conversas são cobrados pela Meta direto no seu cartão, sem margem nossa</li>
            </ul>
          </div>
          <div className={styles.compare} role="table" aria-label="Comparação">
            <div className={styles.row} role="row"><div></div><div>Ferramentas não oficiais</div><div>Bueno Zap</div></div>
            <div className={styles.row} role="row"><div>Risco de bloqueio do número</div><div className={styles.no}>Alto</div><div className={styles.yes}>Regras oficiais da Meta</div></div>
            <div className={styles.row} role="row"><div>Funciona com o celular desligado</div><div className={styles.no}>Não</div><div className={styles.yes}>Sim</div></div>
            <div className={styles.row} role="row"><div>Botões de resposta</div><div className={styles.no}>Limitado</div><div className={styles.yes}>Sim</div></div>
            <div className={styles.row} role="row"><div>Venda volta para os anúncios</div><div className={styles.no}>Não</div><div className={styles.yes}>Conversions API</div></div>
            <div className={styles.row} role="row"><div>Equipe no mesmo número</div><div className={styles.no}>Gambiarra</div><div className={styles.yes}>Rodízio e CRM</div></div>
          </div>
        </div>
      </section>

      <section className={styles.who}>
        <div className={styles.wrap}>
          <span className={styles.eyebrow}>Para quem é</span>
          <h2>Feito para quem vende pelo WhatsApp e investe em anúncio.</h2>
          <div className={styles['who-grid']}>
            <div className={styles['who-card']}><h3>Infoprodutores</h3><p>Cursos, mentorias e desafios vendidos na Hotmart, Kiwify ou Eduzz.</p></div>
            <div className={styles['who-card']}><h3>Equipes comerciais</h3><p>Times de vendas que precisam dividir leads e medir resultado.</p></div>
            <div className={styles['who-card']}><h3>Negócios locais</h3><p>Clínicas, imobiliárias e serviços que recebem contatos pelos anúncios.</p></div>
            <div className={styles['who-card']}><h3>Lojas e e-commerces</h3><p>Quem quer pós-venda, recompra e atendimento rápido.</p></div>
          </div>
        </div>
      </section>

      {/* AÇÃO */}
      <section className={styles.price} id="preco">
        <div className={styles.wrap}>
          <div>
            <span className={styles.eyebrow} style={{ color: 'var(--lime)' }}>Investimento</span>
            <h2>Menos do que uma venda perdida por semana.</h2>
            <p className={styles.lead}>Faça a conta do seu negócio:</p>
            <div className={styles.roi}>
              <div>Se o seu produto custa <b>R$ 297</b>, recuperar <b>2 vendas por mês</b> já paga o Bueno Zap.</div>
              <div>Se custa <b>R$ 997</b>, <b>1 venda recuperada</b> paga o mês e ainda sobra.</div>
            </div>
          </div>
          <div className={styles.plan}>
            <div className={styles.name}>Bueno Zap</div>
            <div className={styles.val}><small>R$</small><strong>497</strong><span>/mês</span></div>
            <div className={styles.note}>Custos de conversa da Meta à parte, pagos direto à Meta.</div>
            <ul>
              <li>WhatsApp com a API oficial</li>
              <li>Recuperação de carrinho, boleto e Pix</li>
              <li>Sequências automáticas com botões</li>
              <li>Rodízio de leads entre vendedoras</li>
              <li>CRM, conversas e etiquetas</li>
              <li>Atendente com IA</li>
              <li>Campanhas para a sua base</li>
              <li>Conversions API para os seus anúncios</li>
              <li>Configuração junto com você</li>
            </ul>
            <a className={`${styles.btn} ${styles.dark}`} href="https://wa.me/5511969107843?text=Ol%C3%A1!%20Quero%20contratar%20o%20Bueno%20Zap." target="_blank" rel="noopener noreferrer">Quero começar agora</a>
          </div>
        </div>
      </section>

      <section className={styles.faq} id="duvidas">
        <div className={styles.wrap}>
          <span className={styles.eyebrow}>Dúvidas</span>
          <h2>Perguntas frequentes</h2>
          <details><summary>Vou perder o meu número ou as conversas antigas?</summary><p>Não. Com o modo Coexistência da Meta, você conecta o número que já usa no WhatsApp Business e continua usando o app no celular. As conversas passam a aparecer também no painel do Bueno Zap.</p></details>
          <details><summary>Preciso pagar a Meta à parte?</summary><p>Sim. A Meta cobra por conversa, com valores definidos por ela, direto no cartão cadastrado na sua conta. O Bueno Zap não cobra margem em cima disso. Respostas a clientes que chamaram você nas últimas 24 horas não são cobradas.</p></details>
          <details><summary>Funciona com a minha plataforma de vendas?</summary><p>Hoje o Bueno Zap recebe compras, carrinhos abandonados, boletos e Pix da Hotmart, Kiwify e Eduzz. Se você usa outra plataforma, fale com a gente.</p></details>
          <details><summary>Posso colocar a minha equipe toda?</summary><p>Sim. Cada pessoa tem o próprio login, e você define quem é administrador e quem é atendente. O rodízio distribui os leads no peso que você escolher.</p></details>
          <details><summary>Dá para mandar mensagem em massa?</summary><p>Dá para enviar campanhas para quem é seu contato, usando modelos aprovados pela Meta e respeitando as regras do WhatsApp. É isso que mantém o seu número seguro.</p></details>
          <details><summary>Quanto tempo leva para começar?</summary><p>Depende da sua conta na Meta estar em dia. Com tudo pronto, a conexão do número leva poucos minutos, e a gente monta as primeiras automações junto com você.</p></details>
        </div>
      </section>

      <section className={styles.final}>
        <div className={styles.wrap}>
          <h2>Cada lead sem resposta é uma venda para o concorrente.</h2>
          <p className={styles.lead}>Chama a gente no WhatsApp e veja o Bueno Zap funcionando no seu negócio.</p>
          <a className={styles.btn} href="https://wa.me/5511969107843?text=Ol%C3%A1!%20Quero%20conhecer%20o%20Bueno%20Zap." target="_blank" rel="noopener noreferrer">Falar com a Bueno Mídias</a>
        </div>
      </section>

      <footer>
        <div className={styles.wrap}>
          <span>OLIVIO CASALOTTI BUENO 4281183890 · CNPJ 45.270.467/0001-90<br />© 2026 Bueno Mídias · Bueno Zap</span>
          <span><a href="https://buenomidias.com.br">buenomidias.com.br</a></span>
        </div>
      </footer>

      <a className={styles.float} href="https://wa.me/5511969107843?text=Ol%C3%A1!%20Quero%20conhecer%20o%20Bueno%20Zap." target="_blank" rel="noopener noreferrer" aria-label="Falar no WhatsApp">
        <svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.9-2.8-1.2-4.6-4.1-4.7-4.3-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.7-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3z" /></svg>
      </a>
    </div>
  )
}