import { SiteNav } from './site-nav';

const SITE = 'https://agendamentosmiriansilva.com.br/';
const CODE = 'https://github.com/msilva55048/mirian-silva-nail-design';
const WHATSAPP = 'https://wa.me/5548998072576';

const screens = [
  ['landing', 'Entrada', 'A porta do site, para clientes novas e antigas.'],
  ['booking', 'Agendamento', 'Só aparecem os horários que estão livres de verdade.'],
  ['agenda', 'Agenda do dia', 'O estado de cada atendimento aparece pela cor.'],
  ['ai', 'Mirian IA', 'Pedido por texto ou voz, com confirmação antes de gravar.'],
];

const stack = [
  ['Interface', 'React 19, TypeScript, Vite, CSS', 'Área da cliente e painel carregados em separado, com layout pensado primeiro para o celular e instalação na tela inicial.'],
  ['Servidor e banco', 'Supabase, PostgreSQL, Edge Functions em Deno', 'Regras de negócio em funções SQL, permissão por linha (RLS), tarefas agendadas e atualização em tempo real.'],
  ['Mensagens', 'WhatsApp Cloud API da Meta, Web Push', 'Modelos de mensagem com botões, webhook com assinatura verificada e notificações no celular.'],
  ['Inteligência artificial', 'Cloudflare Workers AI, GLM-4.7-Flash, BGE-M3, pgvector', 'Chamada de ferramentas, busca semântica (RAG) e limite diário de consumo.'],
  ['Qualidade e entrega', 'GitHub Actions, node:test, PGlite, Playwright, ESLint, Vercel', 'Testes de tela, de regra e de SQL antes de cada publicação.'],
  ['Em estudo', 'Java, Spring Boot, APIs REST', 'Aprofundamento em backend para os próximos projetos.'],
];

const contacts = [
  ['WhatsApp', '(48) 99807-2576', WHATSAPP],
  ['LinkedIn', 'Moisés Moreira', 'https://www.linkedin.com/in/mois%C3%A9s-moreira-247900179/'],
  ['GitHub', 'msilva55048', 'https://github.com/msilva55048'],
  ['Instagram', '@moises.048', 'https://www.instagram.com/moises.048/'],
];

export default function Home() {
  return (
    <>
      <a className="skip" href="#conteudo">Ir para o conteúdo</a>
      <header className="site-header">
        <a className="site-name" href="#inicio">Moisés Moreira</a>
        <SiteNav />
      </header>

      <main id="conteudo">
        <section className="hero" id="inicio">
          <div className="hero-text">
            <h1>Sistemas web que resolvem o trabalho repetitivo</h1>
            <p className="lead">
              Sou o Moisés, desenvolvedor em São José, Santa Catarina. Construí a plataforma que cuida da agenda de um
              estúdio de unhas, com um robô de WhatsApp e uma assistente que atende por voz.
            </p>
            <div className="actions">
              <a className="button" href="#projeto">Ver o projeto</a>
              <a className="button button-quiet" href="#contato">Falar comigo</a>
            </div>
          </div>
        </section>

        <section className="project" id="projeto">
          <div className="section-head">
            <h2>Mirian Silva Nail Design</h2>
            <div>
              <p>
                Antes, a Mirian confirmava os horários uma mensagem por vez. Hoje a cliente agenda pelo site, o robô confirma pelo
                WhatsApp e o painel mostra o dia pronto. O sistema está no ar e é usado por clientes reais.
              </p>
              <div className="actions">
                <a className="button button-outline" href={SITE} target="_blank" rel="noreferrer">Abrir o site</a>
                <a className="button button-outline" href={CODE} target="_blank" rel="noreferrer">Ver o código</a>
              </div>
            </div>
          </div>
          <ul className="screens" aria-label="Telas do sistema">
            {screens.map(([file, title, text]) => (
              <li key={file}>
                <img src={`/telas/${file}.webp`} width={780} height={1688} alt={`Tela ${title} do sistema`} loading="lazy" />
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
          <p className="screens-note">Telas atuais do sistema. Os nomes de clientes são inventados.</p>
          <div className="demo-entry">
            <p className="demo-note">Sem cadastro nem senha. São as telas do sistema com dados inventados: nada do que você fizer chega ao site real.</p>
            <div className="actions demo-actions">
              <a className="button button-light" href="/demo/index.html?perfil=cliente">Entrar como cliente</a>
              <a className="button button-light" href="/demo/index.html?perfil=adm">Entrar como ADM</a>
            </div>
          </div>
        </section>

        <section className="automation" id="automacao">
          <article className="topic">
            <h2>Robô de WhatsApp</h2>
            <div className="topic-body">
              <p className="lead">
                Usa a API oficial da Meta. Na véspera, envia a confirmação com três botões, e a resposta da cliente atualiza
                a agenda sem ninguém no meio.
              </p>
              <dl>
                <div><dt>Troca de horário</dt><dd>O robô consulta a agenda e oferece os próximos horários livres em uma lista.</dd></div>
                <div><dt>Resumo do dia</dt><dd>Ao meio-dia a Mirian recebe quem confirmou, trocou, cancelou ou ainda não respondeu.</dd></div>
                <div><dt>Sem mensagem repetida</dt><dd>Cada envio é registrado antes de sair, e avisos duplicados da Meta são ignorados.</dd></div>
                <div><dt>Consentimento</dt><dd>Só recebe mensagem quem autorizou no site. A trava fica no banco de dados.</dd></div>
              </dl>
            </div>
          </article>

          <article className="topic">
            <h2>Mirian IA</h2>
            <div className="topic-body">
              <p className="lead">
                A assistente do painel. A Mirian fala ou escreve “quem vem amanhã?” ou “bloqueia quarta às 13h”, e recebe a
                resposta ou uma proposta para confirmar.
              </p>
              <ol className="flow">
                <li><strong>Entende o pedido</strong><span>Voz ou texto, em português do dia a dia, mesmo com erro no nome da cliente.</span></li>
                <li><strong>Consulta a agenda</strong><span>A resposta vem dos dados do banco, nunca de um palpite do modelo.</span></li>
                <li><strong>Mostra o que vai fazer</strong><span>Agendar, trocar, cancelar ou bloquear vira uma proposta na tela.</span></li>
                <li><strong>Grava depois do sim</strong><span>Nada muda na agenda sem a confirmação da Mirian.</span></li>
              </ol>
              <p className="topic-note">
                Em produção, consultas e ações seguem regras previsíveis. A camada com modelo de linguagem e RAG foi construída e testada em
                homologação, e hoje está desligada no site.
              </p>
            </div>
          </article>

          <article className="topic">
            <h2>Agenda</h2>
            <div className="topic-body">
              <p className="lead">
                É a parte que mais exige cuidado: um erro aqui vira duas clientes na mesma cadeira.
              </p>
              <dl>
                <div><dt>Horários</dt><dd>Grade por dia da semana, encaixes, bloqueios e feriados de 2027 a 2040.</dd></div>
                <div><dt>Lista de espera</dt><dd>Quando um horário vaga, o sistema avisa a Mirian de quem pode ocupar.</dd></div>
                <div><dt>Indicações</dt><dd>O desconto só é liberado depois que a amiga indicada é atendida.</dd></div>
                <div><dt>Financeiro</dt><dd>Usa o preço gravado em cada atendimento, então reajustes não mudam o passado.</dd></div>
              </dl>
            </div>
          </article>
        </section>

        <section className="stack" id="tecnologias">
          <h2>Tecnologias do projeto</h2>
          <dl className="stack-list">
            {stack.map(([area, tools, use]) => (
              <div key={area}>
                <dt>{area}</dt>
                <dd><strong>{tools}</strong><span>{use}</span></dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="about" id="sobre">
          <h2>Como eu trabalho</h2>
          <div className="about-text">
            <p className="lead">
              Estou em transição de carreira para a programação, com foco em automação e inteligência artificial aplicada.
              Aprendo construindo coisas que alguém precisa usar no dia seguinte.
            </p>
            <p>
              Começo pela regra de negócio, conversando com quem usa o sistema. Testo no celular antes de publicar e só coloco no
              ar o que passou no GitHub Actions. Em dezembro de 2026, eram 401 testes automáticos por envio.
            </p>
            <p>
              Programo com apoio de Claude e ChatGPT. Defino o que precisa ser feito, reviso o resultado e decido o que entra em
              produção.
            </p>
          </div>
        </section>
      </main>

      <footer className="contact" id="contato">
        <div className="contact-head">
          <h2>Vamos conversar</h2>
          <p>Procuro oportunidades em desenvolvimento de software e projetos de automação com IA.</p>
          <a className="button button-light" href={WHATSAPP} target="_blank" rel="noreferrer">Chamar no WhatsApp</a>
        </div>
        <ul className="contact-list">
          {contacts.map(([label, value, href]) => (
            <li key={label}><a href={href} target="_blank" rel="noreferrer"><span>{label}</span><strong>{value}</strong></a></li>
          ))}
        </ul>
        <p className="contact-end">Moisés Moreira, São José, SC. 2026.</p>
      </footer>
    </>
  );
}
