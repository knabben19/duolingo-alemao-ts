// duolingo-terminal.ts
// Mini Duolingo em Alemão no terminal usando TypeScript (Node.js)

import readline = require("readline"); // <-- Importação compatível com Node

interface Question {
  german: string;
  options: string[];
  answer: number;
}

const questions: Question[] = [
  { german: "Hallo", options: ["Olá", "Adeus", "Obrigado", "Por favor"], answer: 0 },
  { german: "Danke", options: ["Sim", "Obrigado", "Desculpe", "Não"], answer: 1 },
  { german: "Guten Morgen", options: ["Boa noite", "Bom dia", "Boa tarde", "Olá"], answer: 1 },
  { german: "Auf Wiedersehen", options: ["Adeus", "Bem-vindo", "Por favor", "Desculpe"], answer: 0 },
  { german: "Ich liebe dich", options: ["Eu te amo", "Eu estou com fome", "Eu não sei", "Eu te odeio"], answer: 0 },
];

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function askQuestion(q: Question): Promise<boolean> {
  return new Promise((resolve) => {
    console.log(`\nQual é a tradução de "${q.german}"?`);
    q.options.forEach((opt, i) => console.log(`${i + 1}. ${opt}`));

    rl.question("Digite o número da resposta: ", (input) => {
      const choice = parseInt(input) - 1;
      if (choice === q.answer) {
        console.log("✅ Correto!");
        resolve(true);
      } else {
        console.log(`❌ Errado! A resposta certa é: ${q.options[q.answer]}`);
        resolve(false);
      }
    });
  });
}

async function startGame() {
  console.log("🎉 Bem-vindo ao Duolingo Alemão no Terminal!");
  console.log("Vamos testar seu vocabulário em alemão.\n");

  let score = 0;

  for (const q of questions) {
    const correct = await askQuestion(q);
    if (correct) score++;
  }

  console.log(`\n🏁 Fim do jogo! Você acertou ${score} de ${questions.length} perguntas.`);
  rl.close();
}

startGame();
