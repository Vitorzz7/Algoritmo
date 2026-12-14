/**
 * DESCOMPLICANDO OS LOGARITMOS - MECÂNICA DO QUIZ E GERAÇÃO DE QR CODES
 */

class QuizEngine {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    if (!this.container) return;

    this.questions = window.QUIZ_QUESTIONS || [];
    this.currentIndex = 0;
    this.score = 0;
    this.streak = 0;
    this.hasAnswered = false;

    this.render();
  }

  render() {
    if (this.currentIndex >= this.questions.length) {
      this.renderVictory();
      return;
    }

    const q = this.questions[this.currentIndex];
    const letters = ['A', 'B', 'C', 'D'];

    this.container.innerHTML = `
      <div class="quiz-widget-card">
        <div class="quiz-header">
          <div>
            <span class="interactive-badge" style="background: linear-gradient(135deg, #8b5cf6, #6366f1);">
              Avaliação Formativa
            </span>
            <div style="font-size: 0.88rem; color: var(--text-muted); margin-top: 0.3rem;">
              Questão ${this.currentIndex + 1} de ${this.questions.length}
            </div>
          </div>
          <div class="quiz-score-badge">
            <span>Pontuação: ${this.score}</span>
          </div>
        </div>

        <div class="quiz-question-box">
          ${q.question}
        </div>

        <div class="quiz-options-list">
          ${q.options.map((opt, idx) => `
            <button class="quiz-option-btn" data-index="${idx}">
              <div class="quiz-option-letter">${letters[idx]}</div>
              <div style="flex: 1;">${opt}</div>
            </button>
          `).join('')}
        </div>

        <div class="quiz-feedback-box" id="quizFeedbackBox">
          <div id="quizFeedbackTitle" style="font-weight: 800; font-size: 1.1rem; margin-bottom: 0.4rem;"></div>
          <div id="quizFeedbackMsg" style="font-size: 0.95rem;"></div>
          <button class="btn-action-primary" id="btnNextQuestion" style="margin-top: 1rem;">
            <span>Avançar Questão</span>
          </button>
        </div>
      </div>
    `;

    if (window.renderMathInElement) {
      window.renderMathInElement(this.container, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false }
        ]
      });
    }

    this.attachEvents();
  }

  attachEvents() {
    const q = this.questions[this.currentIndex];
    const buttons = this.container.querySelectorAll('.quiz-option-btn');
    const feedbackBox = this.container.querySelector('#quizFeedbackBox');
    const feedbackTitle = this.container.querySelector('#quizFeedbackTitle');
    const feedbackMsg = this.container.querySelector('#quizFeedbackMsg');
    const nextBtn = this.container.querySelector('#btnNextQuestion');

    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        if (this.hasAnswered) return;
        this.hasAnswered = true;

        const chosenIdx = parseInt(btn.dataset.index);
        const isCorrect = chosenIdx === q.correctIndex;

        buttons.forEach((b, idx) => {
          b.disabled = true;
          if (idx === q.correctIndex) b.classList.add('correct');
          else if (idx === chosenIdx) b.classList.add('wrong');
        });

        if (isCorrect) {
          this.score += 100;
          feedbackTitle.style.color = 'var(--brand-success)';
          feedbackTitle.textContent = 'Resposta Correta';
        } else {
          feedbackTitle.style.color = 'var(--brand-danger)';
          feedbackTitle.textContent = 'Resposta Incorreta';
        }

        feedbackMsg.innerHTML = q.explanation;
        feedbackBox.classList.add('active');

        if (window.renderMathInElement) {
          window.renderMathInElement(feedbackMsg, {
            delimiters: [
              { left: '$$', right: '$$', display: true },
              { left: '$', right: '$', display: false }
            ]
          });
        }
      });
    });

    nextBtn.addEventListener('click', () => {
      this.currentIndex++;
      this.hasAnswered = false;
      this.render();
    });
  }

  renderVictory() {
    this.container.innerHTML = `
      <div class="quiz-widget-card" style="text-align: center; padding: 3rem 2rem;">
        <h3 style="font-size: 1.8rem; font-weight: 800; color: var(--text-main); margin-bottom: 0.5rem;">
          Módulo Concluído com Sucesso
        </h3>
        <p style="color: var(--text-muted); margin-bottom: 1.5rem;">
          Você finalizou a avaliação formativa deste módulo.
        </p>
        <div class="sim-big-number" style="color: var(--brand-success); margin-bottom: 2rem;">
          ${this.score} Pontos
        </div>
        <button class="btn-action-primary" id="btnRestartQuiz" style="margin: 0 auto;">
          <span>Reiniciar Avaliação</span>
        </button>
      </div>
    `;

    this.container.querySelector('#btnRestartQuiz').addEventListener('click', () => {
      this.currentIndex = 0;
      this.score = 0;
      this.hasAnswered = false;
      this.render();
    });
  }

  static initNativeGame(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const questionBank = [
      { category: 'Conceitos', difficulty: 1, question: 'Qual é o valor de $\\log_2(8)$?', options: ['2', '3', '4', '8'], correct: 1, explanation: '$\\log_2(8)=3$, pois $2^3=8$.', steps: ['Escreva como potência: $8=2^3$.', 'Pergunte qual expoente faz $2^x=8$.', 'O expoente é $3$.'] },
      { category: 'Conceitos', difficulty: 1, question: 'Qual condição é necessária para $\\log_a(b)$ existir?', options: ['$a>0$, $a\\neq1$ e $b>0$', '$a>0$ e $b\\neq0$', '$a\\neq0$ e $b>1$', 'Qualquer base real'], correct: 0, explanation: 'A base deve ser positiva e diferente de 1; o logaritmando deve ser positivo.', steps: ['Verifique a base: $a>0$ e $a\\neq1$.', 'Verifique o logaritmando: $b>0$.'] },
      { category: 'Produto', difficulty: 1, question: 'Aplicando a propriedade do produto, $\\log_3(27\\cdot9)$ é igual a:', options: ['$\\log_3 27\\cdot\\log_3 9$', '$\\log_3 27+\\log_3 9$', '$\\log_3 27-\\log_3 9$', '$27+9$'], correct: 1, explanation: 'Produto vira soma: $\\log_a(bc)=\\log_a b+\\log_a c$.', steps: ['Identifique o produto dentro do logaritmo.', 'Separe em uma soma.', 'Neste caso: $\\log_3 27+\\log_3 9=3+2=5$.'] },
      { category: 'Potência', difficulty: 1, question: 'Qual é o valor de $\\log_2(8^2)$?', options: ['3', '4', '6', '8'], correct: 2, explanation: '$\\log_2(8^2)=2\\cdot\\log_2 8=2\\cdot3=6$.', steps: ['Retire o expoente 2 para frente.', 'Calcule $\\log_2 8=3$.', 'Multiplique: $2\\cdot3=6$.'] },
      { category: 'Bases', difficulty: 1, question: 'Quando a escrita é apenas $\\log(100)$, qual é a base adotada?', options: ['e', '1', '10', '100'], correct: 2, explanation: 'Sem indicar outra base, usa-se o logaritmo decimal de base 10.', steps: ['Observe que a base não foi escrita.', 'Adota-se base 10.', 'Confira: $\\log_{10}(100)=2$.'] },
      { category: 'Quociente', difficulty: 2, question: 'A expressão $\\log_a\\left(\\frac{b}{c}\\right)$ é equivalente a:', options: ['$\\log_a b\\cdot\\log_a c$', '$\\log_a b+\\log_a c$', '$\\log_a b-\\log_a c$', '$\\log_a(b-c)$'], correct: 2, explanation: 'Quociente vira diferença: $\\log_a b-\\log_a c$.', steps: ['Identifique o numerador e o denominador.', 'Mantenha o logaritmo do numerador.', 'Subtraia o logaritmo do denominador.'] },
      { category: 'Mudança de Base', difficulty: 2, question: 'Pela mudança de base, $\\log_2(5)$ pode ser escrito como:', options: ['$\\frac{\\log 5}{\\log 2}$', '$\\frac{\\log 2}{\\log 5}$', '$\\log 5-\\log 2$', '$\\log(5-2)$'], correct: 0, explanation: 'O logaritmando fica no numerador e a base antiga no denominador.', steps: ['Escolha uma nova base disponível.', 'Coloque $\\log(5)$ no numerador.', 'Coloque $\\log(2)$ no denominador.'] },
      { category: 'Produto', difficulty: 2, question: 'Sabendo que $\\log a=2$ e $\\log b=3$, o valor de $\\log(ab)$ é:', options: ['5', '6', '-1', '23'], correct: 0, explanation: '$\\log(ab)=\\log a+\\log b=2+3=5$.', steps: ['Aplique a propriedade do produto.', 'Some $\\log a$ e $\\log b$.', 'Resultado: $2+3=5$.'] },
      { category: 'Potência', difficulty: 2, question: 'Se $\\log_a(b)=3$, quanto vale $\\log_a(b^2)$?', options: ['5', '6', '9', '23'], correct: 1, explanation: 'O expoente passa multiplicando: $2\\cdot3=6$.', steps: ['Identifique o expoente $2$.', 'Aplique $\\log_a(b^n)=n\\log_a b$.', 'Multiplique: $2\\cdot3$.'] },
      { category: 'Funções', difficulty: 2, question: 'A função $f(x)=\\log_2(x)$ é:', options: ['Decrescente', 'Crescente', 'Constante', 'Não definida para $x>0$'], correct: 1, explanation: 'Como a base 2 é maior que 1, a função é crescente.', steps: ['Observe a base: $2>1$.', 'Para bases maiores que 1, a função cresce.', 'O domínio continua sendo $x>0$.'] },
      { category: 'Funções', difficulty: 2, question: 'Qual ponto pertence obrigatoriamente ao gráfico de $f(x)=\\log_a(x)$?', options: ['(0,1)', '(1,0)', '(a,0)', '(0,a)'], correct: 1, explanation: '$\\log_a(1)=0$ para toda base válida, por isso o ponto é $(1,0)$.', steps: ['Calcule $\\log_a(1)$.', 'Como $a^0=1$, o resultado é zero.', 'Portanto, o ponto é $(1,0)$.'] },
      { category: 'Inequações', difficulty: 2, question: 'Se $\\log_2(x)>\\log_2(8)$, então:', options: ['$x<8$', '$x>8$', '$0 \\lt x \\lt 8$', '$x=8$'], correct: 1, explanation: 'Com base 2 maior que 1, a função é crescente e o sinal é mantido.', steps: ['Verifique que $2>1$.', 'Para bases crescentes, compare os argumentos mantendo o sinal.', 'Além disso, $x>0$; a solução é $x>8$.'] },
      { category: 'Inequações', difficulty: 3, question: 'Se $\\log_{0{,}5}(x)>\\log_{0{,}5}(8)$, então:', options: ['$x>8$', '$x<8$', '$0 \\lt x \\lt 8$', '$x\\ge8$'], correct: 2, explanation: 'A base está entre 0 e 1, então a função é decrescente e o sinal é invertido.', steps: ['A base $0{,}5$ está entre 0 e 1.', 'A função é decrescente; inverta o sinal.', 'Interseção com $x>0$: $0 \\lt x \\lt 8$.'] },
      { category: 'Mudança de Base', difficulty: 3, question: 'Usando $\\log 2\\approx0{,}30$ e $\\log 5\\approx0{,}70$, calcule $\\log_2(5)$:', options: ['$0{,}43$', '$2{,}33$', '$3{,}33$', '$7{,}00$'], correct: 1, explanation: '$\\log_2(5)=\\frac{\\log5}{\\log2}=\\frac{0{,}70}{0{,}30}=2{,}33$.', steps: ['Aplique mudança de base para base 10.', 'Monte a fração $0{,}70/0{,}30$.', 'Divida: $7/3\\approx2{,}33$.'] },
      { category: 'Aplicações', difficulty: 3, question: 'Se $pH=5$, qual é a concentração de $H^+$ em $mol/L$?', options: ['$10^{-2}$', '$10^{-3}$', '$10^{-5}$', '$10^5$'], correct: 2, explanation: 'Como $pH=-\\log[H^+]$, temos $[H^+]=10^{-5}$.', steps: ['Substitua $pH=5$: $5=-\\log[H^+]$.', 'Multiplique por $-1$.', 'Use $\\log[H^+]=-5$, obtendo $10^{-5}$.'] },
      { category: 'Conceitos', difficulty: 1, question: 'Quanto vale $\\log_5(1)$?', options: ['0', '1', '5', 'Não existe'], correct: 0, explanation: 'Toda potência elevada a zero vale 1, portanto $\\log_a(1)=0$.', steps: ['Lembre que $5^0=1$.', 'O expoente correspondente é zero.', 'Logo, $\\log_5(1)=0$.'] },
      { category: 'Conceitos', difficulty: 2, question: 'Quanto vale $\\log_a(a)$?', options: ['0', '1', '$a$', '$2a$'], correct: 1, explanation: 'Como $a^1=a$, temos $\\log_a(a)=1$.', steps: ['Observe a base e o logaritmando iguais.', 'Pergunte: “a elevado a qual expoente vale a?”.', 'A resposta é 1.'] },
      { category: 'Produto', difficulty: 1, question: 'Usando $\\log 2=0{,}301$ e $\\log 5=0{,}699$, calcule $\\log(10)$:', options: ['0,398', '0,699', '1', '10'], correct: 2, explanation: '$10=2\\cdot5$, então $\\log(10)=\\log2+\\log5\\approx1$.', steps: ['Escreva $10=2\\cdot5$.', 'Aplique o produto.', 'Some $0{,}301+0{,}699=1$.'] },
      { category: 'Produto', difficulty: 2, question: 'A expressão $\\log_2(4\\cdot8)$ vale:', options: ['5', '6', '7', '32'], correct: 0, explanation: '$\\log_2 4=2$ e $\\log_2 8=3$, logo o resultado é 5.', steps: ['Separe o produto.', 'Calcule $\\log_2 4=2$.', 'Calcule $\\log_2 8=3$ e some: 5.'] },
      { category: 'Potência', difficulty: 1, question: 'Reduza $\\log_3(27^4)$:', options: ['$4\\log_3 27$', '$27\\log_3 4$', '$\\log_3 108$', '$7\\log_3 3$'], correct: 0, explanation: 'O expoente externo multiplica o logaritmo: $\\log_a(b^n)=n\\log_a b$.', steps: ['Identifique o expoente externo 4.', 'Mantenha a base 3.', 'Escreva $4\\cdot\\log_3 27$.'] },
      { category: 'Potência', difficulty: 2, question: 'Quanto vale $\\log_5(125^2)$?', options: ['3', '6', '9', '25'], correct: 1, explanation: '$125=5^3$, então $125^2=5^6$, e $\\log_5(5^6)=6$.', steps: ['Escreva $125=5^3$.', 'Eleve ao quadrado: $125^2=5^6$.', 'O logaritmo é o expoente 6.'] },
      { category: 'Quociente', difficulty: 2, question: 'Sabendo que $\\log a=4$ e $\\log b=1$, calcule $\\log(a/b)$:', options: ['3', '4', '5', '-4'], correct: 0, explanation: 'No quociente, subtraímos os logaritmos: $4-1=3$.', steps: ['Identifique numerador $a$ e denominador $b$.', 'Aplique $\\log(a/b)=\\log a-\\log b$.', 'Calcule $4-1=3$.'] },
      { category: 'Quociente', difficulty: 3, question: 'Simplifique $\\log_2(64)-\\log_2(8)$:', options: ['1', '2', '3', '4'], correct: 2, explanation: 'Usando quociente: $\\log_2(64/8)=\\log_2 8=3$.', steps: ['Reúna em um único logaritmo.', 'Calcule $64/8=8$.', '$\\log_2 8=3$.'] },
      { category: 'Bases', difficulty: 1, question: 'Qual é o valor de $\\ln(e^4)$?', options: ['e', '4', '1', '$e^4$'], correct: 1, explanation: 'O logaritmo natural pergunta qual expoente gera $e^4$, que é 4.', steps: ['Reconheça que a base é $e$.', 'Observe o expoente do argumento.', 'O resultado é 4.'] },
      { category: 'Bases', difficulty: 2, question: 'A expressão $\\log_{10}(1000)$ vale:', options: ['2', '3', '4', '100'], correct: 1, explanation: '$1000=10^3$, portanto $\\log_{10}(1000)=3$.', steps: ['Escreva 1000 como potência de 10.', '$1000=10^3$.', 'O expoente é 3.'] },
      { category: 'Bases', difficulty: 2, question: 'Qual expressão representa $\\log_e(7)$?', options: ['$\\ln(7)$', '$\\log(7)$', '$7e$', '$e^7$'], correct: 0, explanation: 'Logaritmos de base $e$ são chamados naturais e escritos como $\\ln$.', steps: ['Identifique a base $e$.', 'Use a notação especial $\\ln$.', 'Assim, $\\log_e(7)=\\ln(7)$.'] },
      { category: 'Mudança de Base', difficulty: 1, question: 'Para calcular $\\log_7(3)$ com uma calculadora que só tem $\\log$, use:', options: ['$\\frac{\\log 7}{\\log 3}$', '$\\frac{\\log 3}{\\log 7}$', '$\\log(3-7)$', '$\\log3\\cdot\\log7$'], correct: 1, explanation: 'Logaritmando no numerador e base antiga no denominador.', steps: ['Identifique $b=3$ e $a=7$.', 'A nova base pode ser 10.', 'Use $\\log 3/\\log 7$.'] },
      { category: 'Mudança de Base', difficulty: 3, question: 'Se $\\log_3(2)=a$, então $\\log_2(3)$ vale:', options: ['$a$', '$1/a$', '$2a$', '$3a$'], correct: 1, explanation: 'As mudanças de base são recíprocas: $\\log_a b=1/\\log_b a$.', steps: ['Inverta os papéis da base e do argumento.', 'O novo logaritmo é o recíproco.', 'Resultado: $1/a$.'] },
      { category: 'Funções', difficulty: 1, question: 'Qual é o domínio de $f(x)=\\log_3(x+2)$?', options: ['$x>-2$', '$x\\ge-2$', '$x>0$', 'Todos os reais'], correct: 0, explanation: 'O argumento precisa ser positivo: $x+2>0$, logo $x>-2$.', steps: ['Monte a condição $x+2>0$.', 'Subtraia 2 dos dois lados.', 'Domínio: $x>-2$.'] },
      { category: 'Funções', difficulty: 2, question: 'A função $f(x)=\\log_{0{,}5}(x)$ é:', options: ['Crescente', 'Decrescente', 'Constante', 'Par'], correct: 1, explanation: 'Quando a base está entre 0 e 1, o logaritmo é decrescente.', steps: ['Observe a base $0{,}5$.', 'Ela está entre 0 e 1.', 'Portanto, a função é decrescente.'] },
      { category: 'Funções', difficulty: 3, question: 'Qual função é inversa de $g(x)=2^x$?', options: ['$f(x)=x^2$', '$f(x)=\\log_2(x)$', '$f(x)=2/x$', '$f(x)=\\sqrt x$'], correct: 1, explanation: 'Exponencial e logaritmo com mesma base são funções inversas.', steps: ['Troque os papéis de $x$ e $y$.', 'Resolva $y=\\log_2(x)$.', 'Essa é a inversa.'] },
      { category: 'Inequações', difficulty: 2, question: 'Resolva $\\log_2(x)>1$:', options: ['$0 \\lt x \\lt 2$', '$x>2$', '$x<2$', '$x\\ge2$'], correct: 1, explanation: 'Como $1=\\log_2 2$ e a base é maior que 1, temos $x>2$.', steps: ['Escreva $1$ como $\\log_2 2$.', 'Mantenha o sinal por ser base crescente.', 'Interseção com $x>0$: $x>2$.'] },
      { category: 'Inequações', difficulty: 3, question: 'Resolva $\\log_{0{,}5}(x)\\le-1$:', options: ['$0 \\lt x \\le 2$', '$x\\ge2$', '$x\\le2$', '$x>2$'], correct: 1, explanation: '$-1=\\log_{0{,}5}(2)$. Como a base é decrescente, o sinal é invertido: $x\\ge2$.', steps: ['Reconheça $-1=\\log_{0{,}5}(2)$.', 'Inverta a desigualdade.', 'Com $x>0$, a solução é $x\\ge2$.'] },
      { category: 'Aplicações', difficulty: 2, question: 'Se a intensidade é multiplicada por 100, quantos decibéis aumentam?', options: ['10 dB', '20 dB', '100 dB', '2 dB'], correct: 1, explanation: '$10\\log(100)=10\\cdot2=20$ dB.', steps: ['A intensidade ficou multiplicada por $10^2$.', 'Aplique a propriedade da potência.', 'O aumento é $10\\cdot2=20$ dB.'] },
      { category: 'Aplicações', difficulty: 3, question: 'Uma colônia dobra a cada 30 minutos. Quantas horas levam para ficar 8 vezes maior?', options: ['1 hora', '1 hora e meia', '2 horas', '8 horas'], correct: 1, explanation: '$8=2^3$, logo são três duplicações, ou 90 minutos.', steps: ['Escreva $8=2^3$.', 'São necessárias três duplicações.', 'Três vezes 30 minutos resultam em 90 minutos.'] }
    ];

    let selectedCategory = 'Todos';
    let currentQuestions = [];
    let currentIndex = 0;
    let score = 0;
    let lives = 3;
    let streak = 0;
    let bestStreak = 0;
    let correctAnswers = 0;
    let timer = null;
    let timeLeft = 20;
    let initialQuestionTime = 20;

    const savedName = localStorage.getItem('logarithmQuizName') || '';
    const getRanking = () => {
      const ranking = JSON.parse(localStorage.getItem('logarithmQuizRanking') || '[]');
      return ranking.map(item => ({
        ...item,
        mode: item.mode === 'Desafio' ? 'Médio' : item.mode === 'Elite' ? 'Difícil' : item.mode
      }));
    };
    const initialRanking = getRanking();

    const escapeHtml = (value) => String(value).replace(/[&<>'"]/g, character => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
    })[character]);

    const difficultyLabel = ['Treino', 'Médio', 'Difícil', 'Misturado'];
    let rankingMode = 'Misturado';

    container.innerHTML = `
      <div class="native-game-shell">
        <div class="game-hero">
          <div class="game-hero-copy">
            <span class="interactive-badge">Desafio nativo</span>
            <h3>Desafio dos Logaritmos</h3>
            <p>Escolha seu modo, entre no ranking e descubra quanto você sabe.</p>
          </div>
          <label class="game-name-field">
            <span>Seu nome</span>
            <input id="gamePlayerName" type="text" maxlength="18" value="${escapeHtml(savedName)}" placeholder="Ex.: Ana" autocomplete="nickname">
          </label>

        </div>

        <div id="gameSetup" class="game-setup">
          <div class="game-config-panel">
            <div class="game-section-heading">
              <span>1</span>
              <div><strong>Escolha o conteúdo</strong><small>Filtre o assunto desta partida.</small></div>
            </div>
            <div class="game-category-grid">
              ${['Todos','Conceitos','Produto','Potência','Quociente','Bases','Mudança de Base','Funções','Inequações','Aplicações'].map(category => `
                <button class="game-category-btn ${category === 'Todos' ? 'active' : ''}" data-category="${category}">${category}</button>
              `).join('')}
            </div>

            <div class="game-section-heading">
              <span>2</span>
              <div><strong>Selecione o modo</strong><small>O tempo varia conforme a questão.</small></div>
            </div>
            <div class="game-difficulty-layout">
              <div class="game-difficulty-row">
                ${[1,2,3].map(level => `
                  <button class="game-difficulty-btn" data-difficulty="${level}">
                    <strong>${difficultyLabel[level - 1]}</strong>
                    <small>5 questões<br>tempo por nível</small>
                  </button>
                `).join('')}
              </div>
              <button class="game-difficulty-btn game-difficulty-recommended" data-difficulty="4">
                <span class="game-recommended-tag">Recomendado</span>
                <strong>Misturado</strong>
                <small>Fácil + médio + difícil</small>
              </button>
            </div>

            <div class="game-score-actions">
              <div class="game-score-rule">
                <div class="game-score-rule-title">Pontuação por nível</div>
                <div class="game-score-rule-grid">
                  <div><strong>Treino</strong><span>5–15 pts</span></div>
                  <div><strong>Médio</strong><span>20–30 pts</span></div>
                  <div><strong>Difícil</strong><span>35–45 pts</span></div>
                </div>
                <p class="game-score-extra">Acerto rápido fica no limite superior do nível. Erro não soma pontos.</p>
              </div>
              <button class="game-start-btn" id="btnStartNativeGame">Começar desafio</button>
            </div>
          </div>

          <aside class="game-info-panel">
            <section class="game-data-card game-ranking-card">
              <div class="game-panel-title"><strong>Ranking local</strong><span>Por modo</span></div>
              <div class="game-ranking-tabs" aria-label="Filtrar ranking por modo">
                ${difficultyLabel.map(mode => `<button type="button" class="game-ranking-tab ${mode === rankingMode ? 'active' : ''}" data-ranking-mode="${mode}">${mode}</button>`).join('')}
              </div>
              <div id="gameRankingList" class="game-ranking-list"></div>
              <p class="game-storage-note">Este ranking fica salvo neste navegador. Não é compartilhado entre dispositivos.</p>
            </section>
          </aside>
        </div>

        <div id="gameArena" class="game-arena" hidden></div>
      </div>
    `;

    const setup = container.querySelector('#gameSetup');
    const arena = container.querySelector('#gameArena');
    const nameInput = container.querySelector('#gamePlayerName');

    const renderHistoryAndRanking = () => {
      const ranking = getRanking().filter(item => (item.mode || 'Médio') === rankingMode);
      const rankingList = container.querySelector('#gameRankingList');

      rankingList.innerHTML = ranking.length ? ranking.slice(0, 5).map((item, index) => `
        <div class="game-ranking-row">
          <span>${index + 1}</span>
          <strong>${escapeHtml(item.name)}</strong>
          <b>${item.score}</b>
        </div>
      `).join('') : `
        <div class="game-ranking-empty">
          <span>01</span>
          <strong>O primeiro lugar está aberto</strong>
          <p>Conclua uma partida neste modo para entrar no ranking.</p>
        </div>
      `;
    };

    renderHistoryAndRanking();

    container.querySelectorAll('.game-ranking-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('.game-ranking-tab').forEach(tab => tab.classList.remove('active'));
        btn.classList.add('active');
        rankingMode = btn.dataset.rankingMode;
        renderHistoryAndRanking();
      });
    });

    container.querySelectorAll('.game-category-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('.game-category-btn').forEach(item => item.classList.remove('active'));
        btn.classList.add('active');
        selectedCategory = btn.dataset.category;
        if (window.soundSystem) window.soundSystem.playClickSound();
      });
    });

    let selectedDifficulty = 4;
    container.querySelectorAll('.game-difficulty-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.difficulty === '4');
    });
    container.querySelectorAll('.game-difficulty-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('.game-difficulty-btn').forEach(item => item.classList.remove('active'));
        btn.classList.add('active');
        selectedDifficulty = Number(btn.dataset.difficulty);
        if (window.soundSystem) window.soundSystem.playClickSound();
      });
    });

    container.querySelector('#btnStartNativeGame').addEventListener('click', () => {
      const questionCount = 5;
      let pool = selectedCategory === 'Todos'
        ? [...questionBank]
        : questionBank.filter(q => q.category === selectedCategory);

      if (selectedDifficulty === 4) {
        const level1 = pool.filter(q => q.difficulty === 1).sort(() => Math.random() - 0.5).slice(0, 2);
        const level2 = pool.filter(q => q.difficulty === 2).sort(() => Math.random() - 0.5).slice(0, 2);
        const level3 = pool.filter(q => q.difficulty === 3).sort(() => Math.random() - 0.5).slice(0, 1);
        pool = level1.concat(level2, level3);
      } else {
        pool = pool.filter(q => q.difficulty <= selectedDifficulty);
      }
      pool = pool.sort(() => Math.random() - 0.5);

      if (pool.length < questionCount) {
        const usedIds = new Set(pool.map(q => q.question));
        const extra = [...questionBank]
          .filter(q => !usedIds.has(q.question))
          .sort(() => Math.random() - 0.5);
        pool = pool.concat(extra);
      }

      currentQuestions = pool.slice(0, questionCount);
      if (!currentQuestions.length) {
        currentQuestions = [...questionBank].sort(() => Math.random() - 0.5).slice(0, questionCount);
      }

      const playerName = nameInput.value.trim().slice(0, 18);
      if (!playerName) {
        nameInput.focus();
        nameInput.classList.add('input-attention');
        return;
      }
      localStorage.setItem('logarithmQuizName', playerName);
      nameInput.classList.remove('input-attention');

      currentIndex = 0;
      score = 0;
      lives = selectedDifficulty === 1 ? 5 : 3;
      streak = 0;
      bestStreak = 0;
      correctAnswers = 0;
      setup.hidden = true;
      arena.hidden = false;
      renderQuestion();
    });

    const stopTimer = () => {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    };

    const renderQuestion = () => {
      stopTimer();
      if (currentIndex >= currentQuestions.length || lives <= 0) {
        renderFinal();
        return;
      }

      const q = currentQuestions[currentIndex];
      const modeAdjustment = { 1: 5, 2: 0, 3: -5, 4: 0 };
      const questionDifficultyTime = { 1: 35, 2: 45, 3: 55 };
      timeLeft = questionDifficultyTime[q.difficulty] + modeAdjustment[selectedDifficulty];
      initialQuestionTime = timeLeft;

      arena.innerHTML = `
        <div class="game-status-bar">
          <div><span>Questão</span><strong>${currentIndex + 1}/${currentQuestions.length}</strong></div>
          <div><span>Vidas</span><strong id="gameLivesValue" class="game-lives">${'♥'.repeat(lives)}${'♡'.repeat(Math.max(0, (selectedDifficulty === 1 ? 5 : 3) - lives))}</strong></div>
          <div><span>Sequência</span><strong id="gameStreakValue">${streak}x</strong></div>
          <div><span>Pontos</span><strong id="gameScoreValue">${score}</strong></div>
        </div>
        <div class="game-progress-track"><div id="gameProgressFill" class="game-progress-fill" style="width: ${((currentIndex + 1) / currentQuestions.length) * 100}%"></div></div>
        <div class="game-question-card">
          <div class="game-question-meta">
            <span>${q.category}</span>
            <span>Nível ${q.difficulty}</span>
            <div class="game-timer" id="gameTimer"><span>Tempo</span><strong>${timeLeft}s</strong></div>
            <button type="button" class="game-quit-btn" id="btnQuitQuiz">Desistir</button>
          </div>
          <h4 id="gameQuestionText">${q.question}</h4>
          <div class="game-answer-grid">
            ${q.options.map((option, index) => `
              <button class="game-answer-btn" data-answer="${index}">
                <span>${String.fromCharCode(65 + index)}</span>
                <strong>${option}</strong>
              </button>
            `).join('')}
          </div>
          <div id="gameFeedback" class="game-feedback" hidden></div>
        </div>
      `;

      if (window.renderMathInElement) {
        window.renderMathInElement(arena, {
          delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }],
          throwOnError: false
        });
      }

      arena.querySelectorAll('.game-answer-btn').forEach(btn => {
        btn.addEventListener('click', () => answerQuestion(Number(btn.dataset.answer)));
      });

      const quitBtn = document.getElementById('btnQuitQuiz');
      if (quitBtn) {
        quitBtn.addEventListener('click', () => {
          const confirmed = window.confirm('Deseja desistir do desafio atual? Seu resultado parcial será registrado no ranking.');
          if (!confirmed) return;
          stopTimer();
          if (arena._keyHandler) document.removeEventListener('keydown', arena._keyHandler);
          lives = 0;
          renderFinal();
        });
      }

      const keyHandler = (event) => {
        const index = Number(event.key) - 1;
        if (index >= 0 && index <= 3) {
          const btn = arena.querySelector(`[data-answer="${index}"]`);
          if (btn && !btn.disabled) btn.click();
        }
      };
      document.addEventListener('keydown', keyHandler);
      arena.dataset.keyHandler = 'active';

      timer = window.setInterval(() => {
        timeLeft--;
        const timerEl = document.getElementById('gameTimer');
        if (timerEl) timerEl.querySelector('strong').textContent = `${timeLeft}s`;
        if (timeLeft <= 5 && timerEl) timerEl.classList.add('urgent');
        if (timeLeft <= 0) {
          stopTimer();
          document.removeEventListener('keydown', keyHandler);
          answerQuestion(-1);
        }
      }, 1000);

      arena._keyHandler = keyHandler;
    };

    const answerQuestion = (chosenIndex) => {
      stopTimer();
      const q = currentQuestions[currentIndex];
      const correct = chosenIndex === q.correct;
      const buttons = arena.querySelectorAll('.game-answer-btn');

      buttons.forEach((btn, index) => {
        btn.disabled = true;
        if (index === q.correct) btn.classList.add('correct');
        else if (index === chosenIndex) btn.classList.add('wrong');
      });

      if (arena._keyHandler) document.removeEventListener('keydown', arena._keyHandler);

      if (correct) {
        correctAnswers++;
        streak++;
        bestStreak = Math.max(bestStreak, streak);
        const pointRanges = {
          1: [5, 15],
          2: [20, 30],
          3: [35, 45]
        };
        const [minimum, maximum] = pointRanges[q.difficulty];
        const timeRatio = timeLeft / initialQuestionTime;
        const levelPoints = timeRatio >= 0.6
          ? maximum
          : timeRatio >= 0.3
            ? Math.round((minimum + maximum) / 2)
            : minimum;
        score += levelPoints;
        if (window.soundSystem) window.soundSystem.playSuccessSound?.();
      } else {
        lives--;
        streak = 0;
        if (window.soundSystem) window.soundSystem.playErrorSound?.();
      }

      const livesEl = document.getElementById('gameLivesValue');
      const streakEl = document.getElementById('gameStreakValue');
      const scoreEl = document.getElementById('gameScoreValue');
      const maxLives = selectedDifficulty === 1 ? 5 : 3;
      if (livesEl) livesEl.textContent = '♥'.repeat(lives) + '♡'.repeat(Math.max(0, maxLives - lives));
      if (streakEl) streakEl.textContent = `${streak}x`;
      if (scoreEl) scoreEl.textContent = String(score);

      const feedback = document.getElementById('gameFeedback');
      feedback.hidden = false;
      feedback.className = `game-feedback ${correct ? 'correct' : 'wrong'}`;
      feedback.innerHTML = `
        <div class="game-feedback-title">${correct ? 'Resposta correta!' : chosenIndex === -1 ? 'Tempo encerrado!' : 'Resposta incorreta.'}</div>
        ${correct ? '' : `<p class="game-correct-answer"><strong>Alternativa correta:</strong> ${String.fromCharCode(65 + q.correct)} — ${q.options[q.correct]}</p>`}
        <p>${q.explanation}</p>
        <div class="game-explanation-steps">
          ${q.steps.map((step, index) => `<div><span>${index + 1}</span><p>${step}</p></div>`).join('')}
        </div>
        <button class="game-next-btn" id="gameNextBtn">
          ${currentIndex + 1 >= currentQuestions.length || lives <= 0 ? 'Ver resultado' : 'Próxima questão'}
        </button>
      `;

      if (window.renderMathInElement) {
        window.renderMathInElement(feedback, {
          delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }],
          throwOnError: false
        });
      }

      document.getElementById('gameNextBtn').addEventListener('click', () => {
        currentIndex++;
        renderQuestion();
      });
    };

    const renderFinal = () => {
      stopTimer();
      const previousBest = Number(localStorage.getItem('logarithmQuizBest') || 0);
      if (score > previousBest) {
        localStorage.setItem('logarithmQuizBest', String(score));
      }

      const playerName = (nameInput.value.trim() || localStorage.getItem('logarithmQuizName') || 'Jogador').slice(0, 18);
      const safePlayerName = escapeHtml(playerName);
      const modeName = selectedDifficulty === 4 ? 'Misturado' : difficultyLabel[selectedDifficulty - 1];
      const attempt = {
        name: playerName,
        score,
        correct: correctAnswers,
        total: currentQuestions.length,
        mode: modeName === 'Desafio' ? 'Médio' : modeName === 'Elite' ? 'Difícil' : modeName,
        category: selectedCategory,
        date: new Date().toISOString()
      };

      const ranking = getRanking();
      const existingIndex = ranking.findIndex(item =>
        item.name.toLowerCase() === playerName.toLowerCase() &&
        (item.mode || 'Médio') === modeName
      );
      if (existingIndex >= 0) {
        if (score > ranking[existingIndex].score) ranking[existingIndex] = attempt;
      } else {
        ranking.push(attempt);
      }
      ranking.sort((a, b) => b.score - a.score);
      localStorage.setItem('logarithmQuizRanking', JSON.stringify(ranking.slice(0, 5)));

      const record = ranking[0] || attempt;
      arena.innerHTML = `
        <div class="game-final-card">
          <span class="interactive-badge">Resultado final</span>
          <h3>${lives > 0 ? 'Você concluiu o desafio!' : 'Desistência confirmada'}</h3>
          <div class="game-final-score"><span>Pontuação</span><strong>${score}</strong></div>
          <div class="game-final-grid">
            <div><span>Acertos</span><strong>${correctAnswers}/${currentQuestions.length}</strong></div>
            <div><span>Melhor sequência</span><strong>${bestStreak}x</strong></div>
            <div><span>Recorde do modo</span><strong>${Math.max(...getRanking().filter(item => item.mode === (selectedDifficulty === 4 ? 'Misturado' : difficultyLabel[selectedDifficulty - 1])).map(item => item.score), score)}</strong></div>
          </div>
          <p>${lives <= 0 ? `Desafio encerrado, ${safePlayerName}. Você respondeu ${correctAnswers} de ${currentQuestions.length} questões corretamente.` : correctAnswers >= 4 ? `Excelente, ${safePlayerName}. Você acertou ${correctAnswers} de ${currentQuestions.length} questões.` : correctAnswers >= 3 ? `Bom resultado, ${safePlayerName}. Você acertou ${correctAnswers} de ${currentQuestions.length} questões.` : `Bom treino, ${safePlayerName}. Você acertou ${correctAnswers} de ${currentQuestions.length} questões. Revise os passos destacados.`}</p>
          <div class="game-final-actions">
            <button class="game-next-btn" id="gameReplayBtn">Voltar ao início</button>
            <button class="game-secondary-btn" id="gameChangeModeBtn">Jogar novamente</button>
          </div>
        </div>
      `;

      document.getElementById('gameReplayBtn').addEventListener('click', () => {
        setup.hidden = false;
        arena.hidden = true;
        arena.innerHTML = '';
        renderHistoryAndRanking();
        setup.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });

      document.getElementById('gameChangeModeBtn').addEventListener('click', () => {
        stopTimer();
        currentIndex = 0;
        score = 0;
        lives = selectedDifficulty === 1 ? 5 : 3;
        streak = 0;
        bestStreak = 0;
        correctAnswers = 0;
        renderQuestion();
      });
    };
  }
}

window.QuizEngine = QuizEngine;