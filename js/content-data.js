/**
 * DESCOMPLICANDO OS LOGARITMOS - BANCO DE CONTEÚDO DIDÁTICO E QUESTÕES
 * Produto Educacional de Mestrado Profissional (PROFMAT)
 */

const BOOK_CONTENT = {
  cover: {
    id: "cover",
    tag: "Capa do Produto",
    title: "Descomplicando os Logaritmos",
    subtitle: "Um Livro-Site Interativo para o Ensino Médio e Graduação",
    html: `
      <div style="text-align: center; padding: 2.5rem 1.5rem; background: linear-gradient(135deg, rgba(79,70,229,0.08), rgba(6,182,212,0.08)); border-radius: var(--radius-lg); border: 2px solid var(--brand-primary); margin-bottom: 2rem;">
        <span class="interactive-badge">Produto Educacional • Mestrado Profissional</span>
        <h1 style="font-size: 2.8rem; font-weight: 800; color: var(--text-main); margin: 1rem 0 0.5rem;">Descomplicando os Logaritmos</h1>
        <p style="font-size: 1.25rem; color: var(--brand-primary); font-weight: 600; margin-bottom: 2rem;">Abordagem Visual, Interativa e Contextualizada</p>
        
        <div style="background: var(--bg-card); padding: 1.5rem; border-radius: var(--radius-md); max-width: 580px; margin: 0 auto; text-align: left; border: 1px solid var(--border-color);">
          <p style="margin-bottom: 0.5rem;"><strong>Orientador:</strong> Pedro Manuel Sanchez Aguilar</p>
          <p style="margin-bottom: 0.5rem;"><strong>Orientando:</strong> Alessandro Lauro Messias Ferraz</p>
          <p style="margin-bottom: 0.5rem;"><strong>Diretrizes Técnicas:</strong> Padrão CAPES para Produtos Educacionais</p>
          <p style="margin-bottom: 0;"><strong>Programa:</strong> Mestrado Profissional em Matemática em Rede Nacional / PROFMAT</p>
        </div>
      </div>
    `
  },

  techspec: {
    id: "techspec",
    tag: "Ficha Técnica",
    title: "Descrição Técnica do Produto Educacional",
    subtitle: "Parâmetros, metadados e diretrizes de utilização autônoma.",
    html: `
      <div class="didactic-box tip">
        <div class="didactic-icon">i</div>
        <div class="didactic-content">
          <h4>Especificações do Artefato Virtual</h4>
          <p>Esta seção descreve formalmente o produto educacional desenvolvido pelo orientando Alessandro Lauro Messias Ferraz sob a orientação de Pedro Manuel Sanchez Aguilar.</p>
        </div>
      </div>

      <ul style="list-style: none; display: flex; flex-direction: column; gap: 0.8rem; margin: 1.5rem 0;">
        <li style="padding: 0.8rem 1rem; background: var(--bg-card); border: 1px solid var(--border-color); border-radius: var(--radius-sm);">
          <strong>Nível de Ensino:</strong> Ensino Médio e Ensino Superior.
        </li>
        <li style="padding: 0.8rem 1rem; background: var(--bg-card); border: 1px solid var(--border-color); border-radius: var(--radius-sm);">
          <strong>Área de Conhecimento:</strong> Ensino de Matemática e Tecnologias Educacionais.
        </li>
        <li style="padding: 0.8rem 1rem; background: var(--bg-card); border: 1px solid var(--border-color); border-radius: var(--radius-sm);">
          <strong>Orientador:</strong> Pedro Manuel Sanchez Aguilar.
        </li>
        <li style="padding: 0.8rem 1rem; background: var(--bg-card); border: 1px solid var(--border-color); border-radius: var(--radius-sm);">
          <strong>Orientando:</strong> Alessandro Lauro Messias Ferraz.
        </li>
        <li style="padding: 0.8rem 1rem; background: var(--bg-card); border: 1px solid var(--border-color); border-radius: var(--radius-sm);">
          <strong>Categoria:</strong> Artefato Virtual Interativo acessado por navegador.
        </li>
        <li style="padding: 0.8rem 1rem; background: var(--bg-card); border: 1px solid var(--border-color); border-radius: var(--radius-sm);">
          <strong>Finalidade:</strong> Suporte pedagógico ao ensino de logaritmos por meio de modelagem visual, ferramentas dinâmicas e gamificação.
        </li>
      </ul>
    `
  },

  sumario: {
    id: "sumario",
    tag: "Sumário",
    title: "Sumário do Livro-Site",
    subtitle: "Estrutura modular dos conteúdos na ordem pedagógica ideal.",
    html: `
      <div style="background: var(--bg-card); border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 1.5rem;">
        <div style="display: flex; flex-direction: column; gap: 0.65rem;">
          <a href="#cover" class="nav-item" style="color: var(--text-main); border: 1px solid var(--border-color); background: var(--bg-main);"><span><strong>01.</strong> Capa do Produto</span></a>
          <a href="#techspec" class="nav-item" style="color: var(--text-main); border: 1px solid var(--border-color); background: var(--bg-main);"><span><strong>02.</strong> Descrição Técnica</span></a>
          <a href="#sumario" class="nav-item" style="color: var(--text-main); border: 1px solid var(--border-color); background: var(--bg-main);"><span><strong>03.</strong> Sumário do Livro-Site</span></a>
          <a href="#welcome" class="nav-item" style="color: var(--text-main); border: 1px solid var(--border-color); background: var(--bg-main);"><span><strong>04.</strong> Apresentação Institucional</span></a>
          <a href="#cap1" class="nav-item" style="color: var(--text-main); border: 1px solid var(--border-color); background: var(--bg-main);"><span><strong>05.</strong> Capítulo 1 - Alicerce, Definições e Propriedades</span></a>
          <a href="#cap2" class="nav-item" style="color: var(--text-main); border: 1px solid var(--border-color); background: var(--bg-main);"><span><strong>06.</strong> Capítulo 2 - Logaritmos Decimais e Neperianos</span></a>
          <a href="#cap3" class="nav-item" style="color: var(--text-main); border: 1px solid var(--border-color); background: var(--bg-main);"><span><strong>07.</strong> Capítulo 3 - Mudança de Base</span></a>
          <a href="#cap4" class="nav-item" style="color: var(--text-main); border: 1px solid var(--border-color); background: var(--bg-main);"><span><strong>08.</strong> Capítulo 4 - Funções Logarítmicas e Aplicações Práticas</span></a>
          <a href="#cap5" class="nav-item" style="color: var(--text-main); border: 1px solid var(--border-color); background: var(--bg-main);"><span><strong>09.</strong> Capítulo 5 - Equações e Inequações Logarítmicas</span></a>
          <a href="#games" class="nav-item" style="color: var(--text-main); border: 1px solid var(--border-color); background: var(--bg-main);"><span><strong>10.</strong> Gamificação e Atividades Interativas</span></a>
          <a href="#referencias" class="nav-item" style="color: var(--text-main); border: 1px solid var(--border-color); background: var(--bg-main);"><span><strong>11.</strong> Referências Bibliográficas</span></a>
        </div>
      </div>
    `
  },

  welcome: {
    id: "welcome",
    tag: "Apresentação Institucional",
    title: "Apresentação do Produto Educacional",
    subtitle: "Fundamentação Teórica, Metodologia Didática e Guia de Aprendizagem",
    html: `
      <h3 class="section-title">Apresentação</h3>
      <div class="paragraph">
        Este livro-site apresenta o produto educacional <strong>Descomplicando os Logaritmos</strong>, desenvolvido no âmbito do Mestrado Profissional em Matemática em Rede Nacional (PROFMAT). A obra é de autoria de <strong>Alessandro Lauro Messias Ferraz</strong>, sob orientação de <strong>Pedro Manuel Sanchez Aguilar</strong>, e integra uma proposta voltada à elaboração e análise de recursos para a prática profissional em Educação Matemática.
      </div>

      <div class="paragraph">
        Os logaritmos constituem um tema central da Matemática, com aplicações na ciência, na tecnologia e na análise de fenômenos que envolvem crescimento, intensidade e variação em escalas proporcionais. O trabalho busca articular formalização matemática, procedimentos de resolução e contextos de aplicação, oferecendo uma contribuição organizada às discussões sobre o ensino desse conteúdo. Por isso, este material procura estabelecer uma relação mais clara entre definição, propriedades operatórias, representações gráficas e situações práticas.
      </div>

      <h3 class="section-title">Objetivos do produto educacional</h3>
      <div class="paragraph">O produto tem como objetivo sistematizar a abordagem dos logaritmos em uma estrutura articulada, que relacione definição, propriedades operatórias, bases especiais, mudança de base, funções, equações, inequações e modelos aplicados. A apresentação pretende favorecer a compreensão dos procedimentos matemáticos e evidenciar as relações entre diferentes formas de representação.</div>
      <div class="paragraph">Além de seu uso em contextos de sala de aula, especialmente no Ensino Médio, o recurso pode ser adotado em atividades de formação docente e em propostas de intervenção pedagógica. Os simuladores e exercícios não são apresentados como elementos isolados, mas como instrumentos complementares à explicação matemática e à análise de resultados.</div>

      <h3 class="section-title">Abordagem metodológica</h3>
      <div class="paragraph">
        A metodologia combina a formalização matemática com recursos visuais e interativos. Os conceitos são apresentados em uma sequência gradual: inicialmente são retomadas potenciação e radiciação; em seguida, estabelece-se a definição de logaritmo e suas propriedades; depois, estudam-se as bases especiais, a mudança de base, as funções e suas aplicações; por fim, são trabalhadas equações e inequações.
      </div>
      <div class="paragraph">
        As demonstrações têm função de justificar as propriedades utilizadas, e não apenas mostrar seus resultados. Os exercícios apresentam resoluções com passos identificados, de modo que o leitor possa acompanhar o raciocínio e localizar eventuais dificuldades. Os simuladores complementam a leitura ao permitir a alteração de valores e a observação imediata de seus efeitos.
      </div>

      <h3 class="section-title">Estrutura da obra</h3>
      <div class="paragraph"><strong>Capítulo 1.</strong> Retoma os fundamentos algébricos e apresenta a definição de logaritmo, as condições de existência e as propriedades do produto, do quociente e da potência.</div>
      <div class="paragraph"><strong>Capítulo 2.</strong> Estuda os logaritmos decimais e neperianos, suas notações, propriedades e importância em diferentes contextos científicos e históricos.</div>
      <div class="paragraph"><strong>Capítulo 3.</strong> Explica a fórmula de mudança de base e apresenta estratégias para comparar ou converter logaritmos com bases diferentes.</div>
      <div class="paragraph"><strong>Capítulo 4.</strong> Analisa a função logarítmica, seu domínio, sua imagem, sua monotonicidade, sua representação gráfica e sua relação com a função exponencial. Também apresenta aplicações em situações reais.</div>
      <div class="paragraph"><strong>Capítulo 5.</strong> Desenvolve os procedimentos de resolução de equações e inequações logarítmicas, incluindo condições de existência, comparação de argumentos e influência da base.</div>

      <h3 class="section-title">Utilização dos recursos interativos</h3>
      <div class="paragraph">
        Os recursos interativos foram incorporados como apoio à interpretação dos conceitos. Eles permitem observar relações, testar hipóteses e conferir etapas de cálculo, mas não substituem a demonstração matemática. Recomenda-se que o estudante realize a leitura e a resolução antes de consultar o resultado dos simuladores ou dos exercícios resolvidos.
      </div>
      <div class="paragraph">
        O uso sugerido é linear, seguindo a sequência dos capítulos. Contudo, o sumário permite acesso direto a qualquer módulo. Ao concluir as atividades, o estudante deverá retomar os conceitos principais e verificar se compreendeu não apenas a fórmula utilizada, mas também o motivo de sua aplicação.
      </div>

      <h3 class="section-title">Contribuição esperada</h3>
      <div class="paragraph">
        Espera-se que este livro-site contribua para uma compreensão mais significativa dos logaritmos, reduzindo a dependência de procedimentos isolados e fortalecendo a capacidade de interpretar resultados. Ao relacionar os conceitos formais com representações visuais e aplicações, o produto busca favorecer a autonomia do estudante e oferecer ao professor uma alternativa organizada para o estudo do tema.
      </div>
    `
  },

  cap1: {
    id: "cap1",
    tag: "Capítulo 1",
    title: "Alicerce, Definições e Propriedades Operatórias",
    subtitle: "Construa a ideia de logaritmo com potenciação, visualizações e propriedades operatórias.",
    html: `
      <div class="didactic-box success">
        <div class="didactic-icon">◉</div>
        <div class="didactic-content">
          <h4>Seu objetivo neste capítulo</h4>
          <p>Transformar multiplicações, divisões e potências em operações com logaritmos e reconhecer quando usar cada propriedade.</p>
        </div>
      </div>

      <div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0.8rem; margin: 1.2rem 0 2.4rem;">
        <div class="math-block" style="margin: 0;"><strong>1. Relembrar</strong><p style="margin-top: 0.35rem;">Potências e raízes</p></div>
        <div class="math-block" style="margin: 0;"><strong>2. Descobrir</strong><p style="margin-top: 0.35rem;">As propriedades</p></div>
        <div class="math-block" style="margin: 0;"><strong>3. Aplicar</strong><p style="margin-top: 0.35rem;">Simuladores e exercícios</p></div>
      </div>

      <h3 class="section-title">1.1 Potenciação e radiciação como ponto de partida</h3>
      <div class="paragraph">
        Uma potência responde à pergunta: “qual é o resultado ao multiplicar uma base por ela mesma?”. Uma raiz procura uma base que, elevada ao índice indicado, produz o radicando.
      </div>
      <div class="didactic-box tip">
        <div class="didactic-icon">↔</div>
        <div class="didactic-content">
          <h4>Veja a equivalência</h4>
          <p>$$2^3=8 \\qquad\\Longleftrightarrow\\qquad \\sqrt[3]{8}=2$$</p>
          <p>O logaritmo completa esse trio: $\\log_2 8=3$. Os três conceitos perguntam por elementos diferentes da mesma relação.</p>
        </div>
      </div>
      <div id="sun-shadow-interactive-mount"></div>

      <h3 class="section-title">1.2 A ideia central do logaritmo</h3>
      <div class="paragraph">
        Perguntar <strong>qual é o logaritmo?</strong> é o mesmo que perguntar <strong>qual expoente precisamos usar?</strong>
      </div>
      <div class="math-block">
        $$\\Large \\log_a b = x \\iff a^x = b \\quad (a > 0, a \\neq 1, b > 0)$$
        <p style="text-align: center; margin-top: 0.75rem; color: var(--text-muted);">Base positiva e diferente de 1; logaritmando positivo.</p>
      </div>

      <h3 class="section-title">1.3 Logaritmo de um produto</h3>
      <div class="paragraph">
        Para $a > 0$, $a \\neq 1$, $b > 0$ e $c > 0$, usamos a definição de logaritmo para obter a expressão de $\\log_a(b \\cdot c)$ e demonstrar a propriedade do produto:
      </div>
      <div class="didactic-box tip">
        <div class="didactic-icon">1</div>
        <div class="didactic-content">
          <h4>Demonstração</h4>
          <p>Considerando $\\log_a b = x$ e $\\log_a c = y$, temos pela definição de logaritmo:</p>
          <p>$$\\log_a b = x \\Rightarrow a^x = b$$</p>
          <p>$$\\log_a c = y \\Rightarrow a^y = c$$</p>
          <p>Multiplicando as potências membro a membro:</p>
          <p>$$b \\cdot c = a^x \\cdot a^y = a^{x+y}$$</p>
          <p>Aplicando o logaritmo na base $a$:</p>
          <p>$$\\log_a(b \\cdot c) = \\log_a(a^x \\cdot a^y) = \\log_a(a^{x+y}) = x + y = \\log_a b + \\log_a c$$</p>
        </div>
      </div>
      <div class="didactic-box tip">
        <div class="didactic-icon">×</div>
        <div class="didactic-content">
          <h4>Pense assim</h4>
          <p>Uma multiplicação dentro do logaritmo pode ser transformada em uma soma.</p>
          <p>$$\\log_a(bc)=\\log_a b+\\log_a c$$</p>
        </div>
      </div>
      <div class="didactic-box success">
        <div class="didactic-icon">↗</div>
        <div class="didactic-content">
          <h4>Teste rápido</h4>
          <p>Em base 2: $\\log_2(8\\cdot4)=\\log_2 8+\\log_2 4=3+2=5$.</p>
        </div>
      </div>

      <div id="product-log-interactive-mount"></div>

      <h3 class="section-title">1.4 Logaritmo de uma potência</h3>
      <div class="paragraph">
        Quando o logaritmando aparece elevado a um expoente, o expoente pode sair da expressão e passar a multiplicar o logaritmo. Veja a demonstração:
      </div>

      <div class="didactic-box tip">
        <div class="didactic-icon">1</div>
        <div class="didactic-content">
          <h4>Demonstração</h4>
          <p>Considerando $\\log_a b = x$, temos:</p>
          <p>$$\\log_a b = x \\Rightarrow a^x = b$$</p>
          <p>Elevando os dois lados a $n$:</p>
          <p>$$\\log_a(b^n) = \\log_a((a^x)^n) = \\log_a(a^{xn}) = xn = n\\log_a b$$</p>
        </div>
      </div>

      <div class="math-block" style="border-left: 5px solid var(--brand-success);">
        $$\\Large \\log_a(b^n)=n\\cdot\\log_a b$$
        <p style="text-align: center; margin-top: 0.75rem; font-size: 1rem; font-weight: 700; color: var(--text-muted);">O expoente sai do logaritmando e passa a multiplicar o logaritmo.</p>
      </div>

      <h3 class="section-title">Guia Rápido de Aplicação</h3>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1rem; margin-bottom: 1.5rem;">
        <div class="didactic-box tip" style="margin: 0;">
          <div class="didactic-icon">1</div>
          <div class="didactic-content"><h4>Identifique</h4><p>Procure o expoente $n$ dentro do logaritmando.</p></div>
        </div>
        <div class="didactic-box tip" style="margin: 0;">
          <div class="didactic-icon">2</div>
          <div class="didactic-content"><h4>Retire</h4><p>Transforme $\\log_a(b^n)$ em $n\\cdot\\log_a b$.</p></div>
        </div>
        <div class="didactic-box tip" style="margin: 0;">
          <div class="didactic-icon">3</div>
          <div class="didactic-content"><h4>Calcule</h4><p>Determine $\\log_a b$, depois multiplique pelo expoente.</p></div>
        </div>
      </div>

      <h3 class="section-title">Laboratório da Potência</h3>
      <div id="power-log-interactive-mount"></div>

      <h3 class="section-title">1.5 Logaritmo de um quociente</h3>
      <div class="paragraph">
        Analogamente, usamos a definição de logaritmo para obter a expressão de $\\log_a\\left(\\frac{b}{c}\\right)$ e demonstrar a propriedade do quociente:
      </div>

      <div class="didactic-box tip">
        <div class="didactic-icon">1</div>
        <div class="didactic-content">
          <h4>Demonstração</h4>
          <p>Considerando $\\log_a b=x$ e $\\log_a c=y$, temos:</p>
          <p>$$\\log_a b=x \\Rightarrow a^x=b$$</p>
          <p>$$\\log_a c=y \\Rightarrow a^y=c$$</p>
          <p>Dividindo as potências:</p>
          <p>$$\\frac{b}{c}=\\frac{a^x}{a^y}=a^{x-y}$$</p>
          <p>Aplicando o logaritmo na base $a$:</p>
          <p>$$\\log_a\\left(\\frac{b}{c}\\right)=\\log_a(a^{x-y})=x-y=\\log_a b-\\log_a c$$</p>
        </div>
      </div>

      <div class="math-block" style="border-left: 5px solid var(--brand-secondary);">
        $$\\Large \\log_a\\left(\\frac{b}{c}\\right)=\\log_a b-\\log_a c$$
        <p style="text-align: center; margin-top: 0.75rem; font-size: 1rem; font-weight: 700; color: var(--text-muted);">O logaritmo de um quociente é igual à diferença dos logaritmos.</p>
      </div>

      <h3 class="section-title">Laboratório do Quociente</h3>
      <div id="quotient-log-interactive-mount"></div>

      <h3 class="section-title">1.6 Síntese das propriedades</h3>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1rem; margin-bottom: 1.5rem;">
        <div class="didactic-box success" style="margin: 0;">
          <div class="didactic-icon">×</div>
          <div class="didactic-content"><h4>Produto</h4><p>$$\\log_a(bc)=\\log_a b+\\log_a c$$</p></div>
        </div>
        <div class="didactic-box tip" style="margin: 0;">
          <div class="didactic-icon">÷</div>
          <div class="didactic-content"><h4>Quociente</h4><p>$$\\log_a\\left(\\frac{b}{c}\\right)=\\log_a b-\\log_a c$$</p></div>
        </div>
        <div class="didactic-box attention" style="margin: 0;">
          <div class="didactic-icon">n</div>
          <div class="didactic-content"><h4>Potência</h4><p>$$\\log_a(b^n)=n\\cdot\\log_a b$$</p></div>
        </div>
      </div>

      <h3 class="section-title">1.7 Laboratório da regra do peteleco</h3>
      <div id="peteleco-interactive-mount"></div>

      <h3 class="section-title">1.8 Exercícios resolvidos</h3>
      <div id="exercises-cap1-mount"></div>
    `
  },

  cap2: {
    id: "cap2",
    tag: "Capítulo 2",
    title: "Logaritmos Decimais e Neperianos",
    subtitle: "As bases mais importantes da ciência: base 10 e a constante de Euler.",
    html: `
      <div class="didactic-box success">
        <div class="didactic-icon">10/e</div>
        <div class="didactic-content">
          <h4>Por que existem notações especiais?</h4>
          <p>Os logaritmos decimais aparecem em escalas de grandeza e os naturais em crescimento contínuo. Como são muito usados, recebem símbolos mais curtos: $\\log$ e $\\ln$.</p>
        </div>
      </div>

      <h3 class="section-title">2.1 O logaritmo decimal: base 10</h3>
      <div class="paragraph">
        Quando a base não é escrita, considera-se a base 10. Isso significa perguntar: “a potência de 10 que produz o número é qual?”.
      </div>
      <div class="math-block">
        $$\\log_{10} x = \\log x$$
      </div>
      <div class="didactic-box tip">
        <div class="didactic-icon">1</div>
        <div class="didactic-content">
          <h4>Exemplo resolvido passo a passo</h4>
          <p><strong>1.</strong> Calcule $\\log 1000$.</p>
          <p><strong>2.</strong> Escreva o argumento como potência de 10: $1000=10^3$.</p>
          <p><strong>3.</strong> Pela definição: $\\log(10^3)=3$.</p>
        </div>
      </div>

      <h3 class="section-title">2.2 O logaritmo natural: base e</h3>
      <div class="paragraph">
        O logaritmo natural usa como base o número de Euler $e\\approx2{,}71828$. Ele surge naturalmente em processos contínuos, como crescimento populacional e cálculo de juros compostos.
      </div>
      <div class="math-block">
        $$\\log_e x = \\ln x$$
        <p style="text-align: center; margin-top: 0.75rem; color: var(--text-muted);">$\\ln x=y \\iff e^y=x$</p>
      </div>
      <div class="didactic-box tip">
        <div class="didactic-icon">2</div>
        <div class="didactic-content">
          <h4>Exemplo resolvido passo a passo</h4>
          <p><strong>1.</strong> Resolva $\\ln(e^5)$.</p>
          <p><strong>2.</strong> Pelo expoente da base natural: $\\ln(e^5)=5\\ln(e)$.</p>
          <p><strong>3.</strong> Como $\\ln(e)=1$, o resultado é $5$.</p>
        </div>
      </div>

      <h3 class="section-title">2.3 Como diferenciar as bases especiais</h3>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1rem; margin-bottom: 1.5rem;">
        <div class="didactic-box success" style="margin: 0;"><div class="didactic-icon">log</div><div class="didactic-content"><h4>Base 10</h4><p>Usado em escalas decimais, pH e decibéis. $\\log(100)=2$ porque $10^2=100$.</p></div></div>
        <div class="didactic-box tip" style="margin: 0;"><div class="didactic-icon">ln</div><div class="didactic-content"><h4>Base e</h4><p>Usado em crescimento contínuo e cálculos naturais. $\\ln(e^3)=3$ porque $e^3=e^3$.</p></div></div>
      </div>

      <h3 class="section-title">2.4 Revolução histórica e a régua de cálculo</h3>
      <div class="didactic-box tip">
        <div class="didactic-icon">📜</div>
        <div class="didactic-content">
          <h4>Por que os logaritmos foram importantes?</h4>
          <p>John Napier criou os logaritmos para simplificar cálculos astronômicos e navegacionais. As propriedades transformaram multiplicações em somas, permitindo que réguas de cálculo realizassem operações rápidas antes das calculadoras eletrônicas.</p>
        </div>
      </div>

      <h3 class="section-title">2.5 Exercícios resolvidos</h3>
      <div id="exercises-cap2-mount"></div>
    `
  },

  cap3: {
    id: "cap3",
    tag: "Capítulo 3",
    title: "Mudança de Base",
    subtitle: "Converta logaritmos para bases disponíveis em calculadoras e resolva de forma visual.",
    html: `
      <div class="didactic-box success">
        <div class="didactic-icon">⇄</div>
        <div class="didactic-content">
          <h4>Quando usar mudança de base?</h4>
          <p>As calculadoras comuns calculam principalmente $\\log$ e $\\ln$. Para calcular uma base diferente, como $\\log_2 5$, podemos converter ambos os termos para uma base disponível.</p>
        </div>
      </div>

      <h3 class="section-title">3.1 A fórmula de mudança de base</h3>
      <div class="paragraph">
        Para alterar a base de $\\log_a b$ para uma nova base $c$, mantenha o logaritmando no numerador e coloque a base antiga no denominador:
      </div>
      <div class="math-block">
        $$\\log_a b = \\frac{\\log_c b}{\\log_c a}$$
        <p style="text-align: center; margin-top: 0.75rem; color: var(--text-muted);">$c>0$, $c\\neq1$, $a>0$, $a\\neq1$ e $b>0$.</p>
      </div>

      <h3 class="section-title">3.2 Demonstração da fórmula</h3>
      <div class="didactic-box tip">
        <div class="didactic-icon">1</div>
        <div class="didactic-content">
          <h4>Por que a fórmula funciona?</h4>
          <p>Se $\\log_a b=x$, então $b=a^x$. Aplicando $\\log_c$ nos dois lados: $\\log_c b=x\\log_c a$.</p>
          <p>Como $x=\\log_a b$, isolamos: $\\log_a b=\\dfrac{\\log_c b}{\\log_c a}$.</p>
        </div>
      </div>

      <h3 class="section-title">3.3 Exemplo resolvido passo a passo</h3>
      <div class="didactic-box success">
        <div class="didactic-icon">✓</div>
        <div class="didactic-content">
          <h4>Calcule $\\log_2 8$ usando base 10</h4>
          <p><strong>1.</strong> Identifique o logaritmando: $b=8$ e a base antiga: $a=2$.</p>
          <p><strong>2.</strong> Escolha $c=10$: $\\log_2 8=\\dfrac{\\log 8}{\\log 2}$.</p>
          <p><strong>3.</strong> Como $\\log 8\\approx0{,}903$ e $\\log 2\\approx0{,}301$: $\\dfrac{0{,}903}{0{,}301}=3$.</p>
        </div>
      </div>

      <h3 class="section-title">3.4 O Elevador Matemático</h3>
      <div class="paragraph">
        Use a imagem do prédio como memória: o logaritmando sobe para a cobertura; a base antiga desce para o subsolo. Os dois recebem a mesma nova base.
      </div>
      <div id="building-rule-interactive-mount"></div>

      <h3 class="section-title">3.5 Como verificar o resultado</h3>
      <div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0.8rem; margin-bottom: 1.5rem;">
        <div class="math-block" style="margin: 0;"><strong>1. Encontre</strong><p>O numerador.</p></div>
        <div class="math-block" style="margin: 0;"><strong>2. Encontre</strong><p>O denominador.</p></div>
        <div class="math-block" style="margin: 0;"><strong>3. Divida</strong><p>Os dois resultados.</p></div>
      </div>

      <h3 class="section-title">3.6 Exercícios resolvidos</h3>
      <div id="exercises-cap3-mount"></div>
    `
  },

  cap4: {
    id: "cap4",
    tag: "Capítulo 4",
    title: "Funções Logarítmicas e Aplicações Práticas",
    subtitle: "Análise gráfica, monotonicidade e modelagem de fenômenos reais.",
    html: `
      <div class="didactic-box success">
        <div class="didactic-icon">↗</div>
        <div class="didactic-content">
          <h4>O que você vai aprender</h4>
          <p>A função logarítmica transforma a relação exponencial em uma curva: ela responde “qual expoente produz este valor?” e aparece em som, tempo, acidez e fenômenos sísmicos.</p>
        </div>
      </div>

      <h3 class="section-title">4.1 Definição e domínio</h3>
      <div class="paragraph">
        Uma função logarítmica tem a forma $f(x)=\\log_a(x)$, com base $a>0$ e $a\\neq1$. Como o logaritmo só existe para números positivos, o domínio é:
      </div>
      <div class="math-block">
        $$D(f)=\\{x\\in\\mathbb R\\mid x>0\\}=\\left(0,+\\infty\\right)$$
        <p style="text-align: center; margin-top: 0.75rem; color: var(--text-muted);">A imagem é todo o conjunto dos números reais: $Im(f)=\\mathbb R$.</p>
      </div>

      <h3 class="section-title">4.2 Monotonicidade e assíntota</h3>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1rem; margin-bottom: 1.5rem;">
        <div class="didactic-box success" style="margin: 0;"><div class="didactic-icon">↗</div><div class="didactic-content"><h4>Base maior que 1</h4><p>Se $a>1$, a função é crescente: quando $x$ aumenta, $f(x)$ também aumenta.</p></div></div>
        <div class="didactic-box attention" style="margin: 0;"><div class="didactic-icon">↘</div><div class="didactic-content"><h4>Base entre 0 e 1</h4><p>Se $0 \\lt a \\lt 1$, a função é decrescente: quando $x$ aumenta, $f(x)$ diminui.</p></div></div>
      </div>
      <div class="didactic-box tip">
        <div class="didactic-icon">│</div>
        <div class="didactic-content"><h4>Assíntota vertical</h4><p>A curva se aproxima do eixo $y$, ou seja, da reta $x=0$, mas nunca a toca nem passa por ela.</p></div>
      </div>

      <h3 class="section-title">4.3 Pontos notáveis</h3>
      <div class="paragraph">Toda função $f(x)=\\log_a(x)$ passa pelo ponto $(1,0)$, pois $\\log_a(1)=0$, e nunca corta o eixo vertical:</div>
      <div class="math-block">
        $$\\log_a(1)=0\\qquad\\text{e}\\qquad\\log_a(a)=1$$
      </div>

      <h3 class="section-title">4.4 Relação com a função exponencial</h3>
      <div class="paragraph">
        A função exponencial $g(x)=a^x$ é a inversa de $f(x)=\\log_a(x)$. Por isso, seus gráficos são simétricos em relação à reta $y=x$.
      </div>
      <div class="didactic-box tip">
        <div class="didactic-icon">⇄</div>
        <div class="didactic-content">
          <h4>Como interpretar a relação inversa</h4>
          <p>Se $(2,3)$ pertence à exponencial $y=a^x$, então $(3,2)$ pertence ao logaritmo $y=\\log_a(x)$. Trocar domínio e imagem apenas representa a operação inversa.</p>
        </div>
      </div>

      <h3 class="section-title">4.5 Laboratório gráfico da função</h3>
      <div class="paragraph">
        Alterne a base e observe três características: crescimento ou decrescimento, passagem pelo ponto $(1,0)$ e simetria com a exponencial.
      </div>
      <div id="chart-simulator-mount"></div>

      <h3 class="section-title">4.6 Aplicações no cotidiano</h3>
      <div class="paragraph">
        Os logaritmos comprimem escalas muito grandes em números mais fáceis de comparar. Use os simuladores abaixo e acompanhe o que cada entrada representa:
      </div>
      <div id="real-world-simulators-mount"></div>

      <h3 class="section-title">4.7 Como resolver problemas de aplicação</h3>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1rem; margin-bottom: 1.5rem;">
        <div class="didactic-box tip" style="margin: 0;"><div class="didactic-icon">1</div><div class="didactic-content"><h4>Identifique</h4><p>Reconheça base, argumento, medida inicial e o que se procura.</p></div></div>
        <div class="didactic-box tip" style="margin: 0;"><div class="didactic-icon">2</div><div class="didactic-content"><h4>Substitua</h4><p>Coloque os dados na fórmula do fenômeno e simplifique.</p></div></div>
        <div class="didactic-box tip" style="margin: 0;"><div class="didactic-icon">3</div><div class="didactic-content"><h4>Interprete</h4><p>Converta o resultado matemático para unidades e contexto reais.</p></div></div>
      </div>

      <h3 class="section-title">4.8 Exercícios resolvidos</h3>
      <div id="exercises-cap4-mount"></div>
    `
  },

  cap5: {
    id: "cap5",
    tag: "Capítulo 5",
    title: "Equações e Inequações Logarítmicas",
    subtitle: "Métodos de resolução analítica e restrições de domínio.",
    html: `
      <div class="didactic-box success">
        <div class="didactic-icon">✓</div>
        <div class="didactic-content">
          <h4>Antes de resolver, faça estas perguntas</h4>
          <p>O que precisa ser positivo? Qual base está sendo usada? É uma igualdade ou uma desigualdade? Quais soluções aparecem na condição de existência?</p>
        </div>
      </div>

      <h3 class="section-title">5.1 Condições de existência</h3>
      <div class="paragraph">Em $\\log_a(f(x))$, três condições precisam ser observadas antes de considerar uma resposta válida:</div>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1rem; margin-bottom: 1.5rem;">
        <div class="didactic-box tip" style="margin: 0;"><div class="didactic-icon">1</div><div class="didactic-content"><h4>Base válida</h4><p>$$a>0\\quad e\\quad a\\neq1$$</p></div></div>
        <div class="didactic-box tip" style="margin: 0;"><div class="didactic-icon">2</div><div class="didactic-content"><h4>Argumento positivo</h4><p>$$f(x)>0$$</p></div></div>
        <div class="didactic-box tip" style="margin: 0;"><div class="didactic-icon">3</div><div class="didactic-content"><h4>Validação final</h4><p>A solução encontrada deve satisfazer todas as condições do problema.</p></div></div>
      </div>

      <h3 class="section-title">5.2 Quando os dois lados têm a mesma base</h3>
      <div class="paragraph">Se os logaritmos estão na mesma base válida e os argumentos são positivos, podemos comparar diretamente os argumentos:</div>
      <div class="math-block">
        $$\\log_a(f(x))=\\log_a(g(x))\\quad\\Longrightarrow\\quad f(x)=g(x)$$
        <p style="text-align: center; margin-top: 0.75rem; color: var(--text-muted);">Depois da comparação algébrica, verificar $f(x)>0$ e $g(x)>0$.</p>
      </div>

      <h3 class="section-title">5.3 Resolvendo uma equação por etapas</h3>
      <div class="didactic-box tip">
        <div class="didactic-icon">→</div>
        <div class="didactic-content">
          <h4>Método geral</h4>
          <p><strong>1.</strong> Determine as condições de existência.</p>
          <p><strong>2.</strong> Use propriedades para obter logaritmos na mesma base.</p>
          <p><strong>3.</strong> Compare ou aplique a definição $\\log_a(b)=x\\iff b=a^x$.</p>
          <p><strong>4.</strong> Resolva a equação resultante.</p>
          <p><strong>5.</strong> Confirme cada resposta nas condições iniciais.</p>
        </div>
      </div>

      <h3 class="section-title">5.4 Equações que exigem mudança de variável</h3>
      <div class="paragraph">Quando a expressão possui $[\\log_a(x)]^2$, pode ser útil substituir $u=\\log_a(x)$. Depois, resolva a equação em $u$ e retorne a $x$ pela definição do logaritmo.</div>

      <h3 class="section-title">5.5 Inequações logarítmicas</h3>
      <div class="paragraph">O procedimento lembra o das equações, mas o sentido da desigualdade depende da base da função logarítmica:</div>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1rem; margin-bottom: 1.5rem;">
        <div class="didactic-box success" style="margin: 0;"><div class="didactic-icon">↗</div><div class="didactic-content"><h4>Base maior que 1</h4><p>Se $a>1$, a função é crescente. Portanto:</p><p>$$\\log_a(f(x)) > \\log_a(g(x)) \\Rightarrow f(x) > g(x)$$</p></div></div>
        <div class="didactic-box attention" style="margin: 0;"><div class="didactic-icon">↘</div><div class="didactic-content"><h4>Base entre 0 e 1</h4><p>Se $0 \\lt a \\lt 1$, a função é decrescente. Portanto:</p><p>$$\\log_a(f(x)) > \\log_a(g(x)) \\Rightarrow f(x) \\lt g(x)$$</p></div></div>
      </div>

      <h3 class="section-title">5.6 Laboratório analítico de inequações</h3>
      <div class="exercise-card">
        <div style="display: flex; gap: 1rem; align-items: center; margin-bottom: 1.2rem; flex-wrap: wrap;">
          <label style="font-weight: 700;">Digite o valor da base (a):</label>
          <input type="number" id="inputCustomBase" class="custom-number-input" value="2.0" step="0.1" min="0.1" max="10" style="width: 80px;">
          <button class="btn-action-primary" id="btnTestIneq">Testar Comportamento</button>
        </div>
        <div class="sim-output-badge" style="text-align: left; padding: 1.2rem;">
          <div id="ineqCustomTitle" style="font-weight: 700; color: var(--brand-primary); margin-bottom: 0.4rem;">Status para Base a = 2.0 (Crescente):</div>
          <div id="ineqCustomDesc" style="font-size: 1rem; color: var(--text-main);">
            $$\\log_{2}(x) > \\log_{2}(8) \\implies x > 8 \\quad (\\text{Mantém o sinal da desigualdade})$$
          </div>
          <div id="ineqStepText" style="margin-top: 0.8rem; line-height: 1.6;">
            <strong>Passo a passo:</strong><br>1. Base maior que 1: função crescente.<br>2. Compare os argumentos mantendo o sinal.<br>3. Confira a condição $x>0$. Resultado: $x>8$.
          </div>
        </div>
      </div>

      <h3 class="section-title">5.7 Resumo do método</h3>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1rem; margin-bottom: 1.5rem;">
        <div class="didactic-box success" style="margin: 0;"><div class="didactic-icon">=</div><div class="didactic-content"><h4>Equação</h4><p>Igualdade de argumentos na mesma base, seguida da verificação do domínio.</p></div></div>
        <div class="didactic-box tip" style="margin: 0;"><div class="didactic-icon">&gt;</div><div class="didactic-content"><h4>Inequação crescente</h4><p>Com $a>1$, compare os argumentos sem inverter o sinal.</p></div></div>
        <div class="didactic-box attention" style="margin: 0;"><div class="didactic-icon">&lt;</div><div class="didactic-content"><h4>Inequação decrescente</h4><p>Com $0&lt;a&lt;1$, compare os argumentos invertendo o sinal.</p></div></div>
      </div>

      <h3 class="section-title">5.8 Exercícios resolvidos</h3>
      <div id="exercises-cap5-mount"></div>
    `
  },

  games: {
    id: "games",
    tag: "Gamificação",
    title: "Central de Jogos e Atividades Interativas",
    subtitle: "Ambiente gamificado integrado para fixação de conceitos e avaliação formativa.",
    html: `
      <div id="native-game-mount"></div>
    `
  },

  referencias: {
    id: "referencias",
    tag: "Referências",
    title: "Referências Bibliográficas",
    subtitle: "Obras, exames oficiais e materiais didáticos consultados na elaboração deste produto educacional.",
    html: `
      <div class="didactic-box tip">
        <div class="didactic-icon">📚</div>
        <div class="didactic-content">
          <h4>Fontes Utilizadas</h4>
          <p>Abaixo estão reunidos os livros didáticos, provas oficiais e portais educacionais que fundamentaram os conteúdos e exercícios desta obra.</p>
        </div>
      </div>

      <ul style="list-style: none; display: flex; flex-direction: column; gap: 0.9rem; margin: 1.5rem 0;">
        <li style="padding: 1rem 1.2rem; background: var(--bg-card); border: 1px solid var(--border-color); border-radius: var(--radius-sm); line-height: 1.65;">
          <a href="https://exercicios.brasilescola.uol.com.br/exercicios-matematica/exercicios-sobre-inequacoes-logaritmicas.htm" target="_blank" rel="noopener noreferrer" style="color: var(--brand-primary); text-decoration: underline; font-weight: 600;">Exercícios sobre inequações logarítmicas - Brasil Escola</a>, acessado em 27/09/2026.
        </li>
        <li style="padding: 1rem 1.2rem; background: var(--bg-card); border: 1px solid var(--border-color); border-radius: var(--radius-sm); line-height: 1.65;">
          <strong>IEZZI, G.; DOLCE, O.; MURAKAMI, C.</strong> <em>Fundamentos da Matemática Elementar – Vol. 2: Logaritmos.</em> 10. ed. São Paulo: Atual, 2013.
        </li>
        <li style="padding: 1rem 1.2rem; background: var(--bg-card); border: 1px solid var(--border-color); border-radius: var(--radius-sm); line-height: 1.65;">
          ENEM 2011 a 2025 – Exame Nacional do Ensino Médio. <strong>INEP – Instituto Nacional de Estudos e Pesquisas Educacionais Anísio Teixeira.</strong> Ministério da Educação. Acesso em: 1 a 26 Setembro de 2026.
        </li>
        <li style="padding: 1rem 1.2rem; background: var(--bg-card); border: 1px solid var(--border-color); border-radius: var(--radius-sm); line-height: 1.65;">
          <a href="https://www.qconcursos.com/questoes-de-concursos/disciplinas/matematica-matematica/inequacao-logaritmica/questoes" target="_blank" rel="noopener noreferrer" style="color: var(--brand-primary); text-decoration: underline; font-weight: 600;">Questões de Matemática - Inequação Logarítmica para Concurso | Qconcursos.com</a>. Acesso em: 27 de setembro de 2026.
        </li>
        <li style="padding: 1rem 1.2rem; background: var(--bg-card); border: 1px solid var(--border-color); border-radius: var(--radius-sm); line-height: 1.65;">
          <strong>Sistema Positivo de Ensino</strong> : ensino médio : formação geral básica : livro didático + guia de estudos : matemática e suas tecnologias : matemática / Pedro Araújo. – Curitiba: Cia. Bras. de Educação e Sistemas de Ensino, 2025.
        </li>
        <li style="padding: 1rem 1.2rem; background: var(--bg-card); border: 1px solid var(--border-color); border-radius: var(--radius-sm); line-height: 1.65;">
          <a href="https://www.qconcursos.com/concursos" target="_blank" rel="noopener noreferrer" style="color: var(--brand-primary); text-decoration: underline; font-weight: 600;">https://www.qconcursos.com/concursos</a>. Acesso em: 28 de setembro de 2026.
        </li>
      </ul>
    `
  }
};

const EXERCISES_DATA = {
  cap1: [
    {
      id: "ex-cap1-1",
      source: "ENEM 2017",
      difficulty: "Fácil",
      question: "Para medir a intensidade luminosa $I$, usa-se $L = \\log_{10}(I/I_0)$. Se a intensidade $I$ quadruplicar ($I = 4 I_0$), e considerando $\\log_{10} 2 \\approx 0{,}30$, o valor do novo nível $L$ será igual a:",
      options: ["0,30", "0,60", "0,90", "1,20", "1,50"],
      correctIndex: 1,
      steps: [
        { label: "Passo 1: Substituição na Fórmula", content: "$$L = \\log_{10}(4) = \\log_{10}(2^2)$$" },
        { label: "Passo 2: Aplicação da Regra do Peteleco", content: "$$L = 2 \\cdot \\log_{10}(2) = 2 \\cdot 0{,}30 = 0{,}60$$" },
        { label: "Conclusão", content: "<strong>Gabarito: 0,60 (Alternativa B)</strong>." }
      ]
    },
    {
      id: "ex-cap1-2",
      source: "UNICAMP",
      difficulty: "Intermediário",
      question: "Se $\\log_a b = 3$, o valor numérico da expressão algébrica $\\log_a(a^2 \\cdot b^3)$ equivale a:",
      options: ["5", "7", "9", "11", "13"],
      correctIndex: 3,
      steps: [
        { label: "Passo 1: Propriedade do Produto", content: "$$\\log_a(a^2 \\cdot b^3) = \\log_a(a^2) + \\log_a(b^3)$$" },
        { label: "Passo 2: Regra do Peteleco e Substituição", content: "$$2 \\cdot \\log_a(a) + 3 \\cdot \\log_a(b) = 2(1) + 3(3) = 2 + 9 = 11$$" },
        { label: "Conclusão", content: "<strong>Gabarito: 11 (Alternativa D)</strong>." }
      ]
    }
  ],

  cap2: [
    {
      id: "ex-cap2-1",
      source: "ENEM 2017",
      difficulty: "Intermediário",
      question: "Em um estudo sobre acidez do solo, o pH é calculado por $\\text{pH} = -\\log_{10}[\\text{H}^+]$. Sabendo que uma amostra de solo apresentou concentração de íons hidrogênio $[\\text{H}^+] = 10^{-5} \\text{ mol/L}$, determine o pH dessa amostra:",
      options: ["2", "3", "5", "7", "10"],
      correctIndex: 2,
      steps: [
        { label: "Passo 1: Substituição na Fórmula", content: "$$\\text{pH} = -\\log_{10}(10^{-5})$$" },
        { label: "Passo 2: Regra do Peteleco com Logaritmo Decimal", content: "$$\\text{pH} = -(-5) \\cdot \\log_{10}(10) = 5 \\cdot 1 = 5$$" },
        { label: "Conclusão", content: "<strong>Gabarito: 5 (Alternativa C)</strong>." }
      ]
    },
    {
      id: "ex-cap2-2",
      source: "UNICAMP",
      difficulty: "Intermediário",
      question: "O crescimento de uma cultura de bactérias é modelado por $N(t) = N_0 \\cdot e^{0{,}4 t}$, em que $t$ é medido em horas. O tempo $t$ necessário para que a população inicial $N_0$ triplique ($N(t) = 3 N_0$), expresso em termos de logaritmo natural ($\\ln$), é:",
      options: ["t = 2,5 · ln(3)", "t = 0,4 · ln(3)", "t = ln(3) / 2,5", "t = 3 · ln(0,4)", "t = ln(0,4) / 3"],
      correctIndex: 0,
      steps: [
        { label: "Passo 1: Igualando a População", content: "$$3 N_0 = N_0 \\cdot e^{0{,}4 t} \\implies e^{0{,}4 t} = 3$$" },
        { label: "Passo 2: Aplicando Logaritmo Natural (ln) dos dois lados", content: "$$\\ln(e^{0{,}4 t}) = \\ln(3) \\implies 0{,}4 t = \\ln(3)$$" },
        { label: "Passo 3: Isolando o Tempo", content: "$$t = \\frac{\\ln(3)}{0{,}4} = \\frac{\\ln(3)}{2/5} = 2{,}5 \\cdot \\ln(3)$$" },
        { label: "Conclusão", content: "<strong>Gabarito: t = 2,5 · ln(3) (Alternativa A)</strong>." }
      ]
    }
  ],

  cap3: [
    {
      id: "ex-cap3-1",
      source: "ENEM 2019",
      difficulty: "Intermediário",
      question: "Uma calculadora científica possui teclas especiais para logaritmo decimal ($\\log x$) e natural ($\\ln x$). Um estudante deseja calcular o valor aproximado de $\\log_2 5$. Considerando os dados aproximados $\\log_{10} 2 \\approx 0{,}30$ e $\\log_{10} 5 \\approx 0{,}70$, assinale a opção com o valor obtido:",
      options: ["1,42", "2,10", "2,33", "2,50", "3,00"],
      correctIndex: 2,
      steps: [
        { label: "Passo 1: Aplicação da Mudança de Base para 10", content: "$$\\log_2 5 = \\frac{\\log_{10} 5}{\\log_{10} 2}$$" },
        { label: "Passo 2: Divisão dos Valores Dados", content: "$$\\log_2 5 = \\frac{0{,}70}{0{,}30} = \\frac{7}{3} \\approx 2{,}33$$" },
        { label: "Conclusão", content: "<strong>Gabarito: 2,33 (Alternativa C)</strong>." }
      ]
    },
    {
      id: "ex-cap3-2",
      source: "FUVEST",
      difficulty: "Avançado",
      question: "Sabendo que $\\log_{10} 2 = a$ e $\\log_{10} 3 = b$, o valor de $\\log_{10} 18$ expresso em função de $a$ e $b$ equivale a:",
      options: ["a + b", "a + 2b", "2a + b", "a² · b", "a · b²"],
      correctIndex: 1,
      steps: [
        { label: "Passo 1: Fatoração em Primos", content: "$$18 = 2 \\cdot 3^2$$" },
        { label: "Passo 2: Propriedades de Produto e Potência", content: "$$\\log_{10}(18) = \\log_{10}(2 \\cdot 3^2) = \\log_{10}(2) + \\log_{10}(3^2) = \\log_{10}(2) + 2 \\log_{10}(3)$$" },
        { label: "Passo 3: Substituição das Variáveis", content: "$$\\log_{10}(18) = a + 2b$$" },
        { label: "Conclusão", content: "<strong>Gabarito: a + 2b (Alternativa B)</strong>." }
      ]
    }
  ],

  cap4: [
    {
      id: "ex-cap4-1",
      source: "ENEM 2020",
      difficulty: "Intermediário",
      question: "O nível sonoro $\\beta$, medido em decibéis (dB), é dado por $\\beta = 10 \\cdot \\log_{10}(I / I_0)$, onde $I_0 = 10^{-12} \\text{ W/m}^2$. Se um show gera uma intensidade sonora $I = 10^{-4} \\text{ W/m}^2$, o nível sonoro $\\beta$ medido é:",
      options: ["40 dB", "60 dB", "80 dB", "100 dB", "120 dB"],
      correctIndex: 2,
      steps: [
        { label: "Passo 1: Razão de Intensidade", content: "$$\\frac{I}{I_0} = \\frac{10^{-4}}{10^{-12}} = 10^{-4 - (-12)} = 10^8$$" },
        { label: "Passo 2: Logaritmo e Decibéis", content: "$$\\beta = 10 \\cdot \\log_{10}(10^8) = 10 \\cdot 8 = 80 \\text{ dB}$$" },
        { label: "Conclusão", content: "<strong>Gabarito: 80 dB (Alternativa C)</strong>." }
      ]
    },
    {
      id: "ex-cap4-2",
      source: "UNESP",
      difficulty: "Intermediário",
      question: "A magnitude $M$ de um terremoto na escala Richter se relaciona com a energia liberada $E$ (em Joules) pela equação $M = \\frac{2}{3} \\log_{10}(E / E_0)$, com $E_0 = 10^{4,5} \\text{ J}$. Para um sismo de magnitude $M = 7$, o valor da energia $E$ é:",
      options: ["10^10 J", "10^12 J", "10^15 J", "10^18 J", "10^20 J"],
      correctIndex: 2,
      steps: [
        { label: "Passo 1: Isolando o Logaritmo", content: "$$7 = \\frac{2}{3} \\log_{10}\\left(\\frac{E}{10^{4,5}}\\right) \\implies \\log_{10}\\left(\\frac{E}{10^{4,5}}\\right) = 10,5$$" },
        { label: "Passo 2: Definição de Logaritmo", content: "$$\\frac{E}{10^{4,5}} = 10^{10,5} \\implies E = 10^{10,5} \\cdot 10^{4,5} = 10^{15} \\text{ J}$$" },
        { label: "Conclusão", content: "<strong>Gabarito: 10^15 J (Alternativa C)</strong>." }
      ]
    }
  ],

  cap5: [
    {
      id: "ex-cap5-1",
      source: "ENEM 2018",
      difficulty: "Intermediário",
      question: "O pH de uma solução aquosa é dado por $\\text{pH} = -\\log_{10}[\\text{H}^+]$, em que $[\\text{H}^+]$ é a concentração de íons hidrogênio em mol/L. Se uma solução possui $\\text{pH} = 3$, e ao ser diluída sua concentração $[\\text{H}^+]$ é dividida por 100, o novo pH será igual a:",
      options: ["1", "2", "4", "5", "6"],
      correctIndex: 3,
      steps: [
        { label: "Passo 1: Concentração Inicial", content: "$$3 = -\\log_{10}[\\text{H}^+] \\implies [\\text{H}^+] = 10^{-3} \\text{ mol/L}$$" },
        { label: "Passo 2: Nova Concentração e pH", content: "$$[\\text{H}^+]_{\\text{novo}} = \\frac{10^{-3}}{100} = 10^{-5} \\implies \\text{pH} = -\\log_{10}(10^{-5}) = 5$$" },
        { label: "Conclusão", content: "<strong>Gabarito: pH = 5 (Alternativa D)</strong>." }
      ]
    },
    {
      id: "ex-cap5-2",
      source: "FUVEST",
      difficulty: "Avançado",
      question: "Considere a inequação logarítmica $\\log_{0,5}(x - 2) > -2$. O conjunto solução $S$ dessa inequação nos números reais é dado por:",
      options: ["x > 6", "2 < x < 6", "x < 6", "x > 2", "0 < x < 4"],
      correctIndex: 1,
      steps: [
        { label: "Passo 1: Condição de Existência (C.E.)", content: "$$x - 2 > 0 \\implies x > 2$$" },
        { label: "Passo 2: Inversão do Sinal (Base 0,5 < 1)", content: "Como a base é $0,5$ (entre 0 e 1), inverte-se a desigualdade:<br>$$x - 2 < (0,5)^{-2} \\implies x - 2 < 4 \\implies x < 6$$" },
        { label: "Passo 3: Intersecção com a C.E.", content: "Unindo $x > 2$ e $x < 6$, temos $2 < x < 6$.<br><strong>Gabarito: 2 < x < 6 (Alternativa B)</strong>." }
      ]
    }
  ]
};

window.BOOK_CONTENT = BOOK_CONTENT;
window.EXERCISES_DATA = EXERCISES_DATA;