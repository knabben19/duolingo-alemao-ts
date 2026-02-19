"use strict";
// duolingo-terminal.ts
// Mini Duolingo em Alemão no terminal usando TypeScript (Node.js)
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
var readline = require("readline"); // <-- Importação compatível com Node
var questions = [
    { german: "Hallo", options: ["Olá", "Adeus", "Obrigado", "Por favor"], answer: 0 },
    { german: "Danke", options: ["Sim", "Obrigado", "Desculpe", "Não"], answer: 1 },
    { german: "Guten Morgen", options: ["Boa noite", "Bom dia", "Boa tarde", "Olá"], answer: 1 },
    { german: "Auf Wiedersehen", options: ["Adeus", "Bem-vindo", "Por favor", "Desculpe"], answer: 0 },
    { german: "Ich liebe dich", options: ["Eu te amo", "Eu estou com fome", "Eu não sei", "Eu te odeio"], answer: 0 },
];
var rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});
function askQuestion(q) {
    return new Promise(function (resolve) {
        console.log("\nQual \u00E9 a tradu\u00E7\u00E3o de \"".concat(q.german, "\"?"));
        q.options.forEach(function (opt, i) { return console.log("".concat(i + 1, ". ").concat(opt)); });
        rl.question("Digite o número da resposta: ", function (input) {
            var choice = parseInt(input) - 1;
            if (choice === q.answer) {
                console.log("✅ Correto!");
                resolve(true);
            }
            else {
                console.log("\u274C Errado! A resposta certa \u00E9: ".concat(q.options[q.answer]));
                resolve(false);
            }
        });
    });
}
function startGame() {
    return __awaiter(this, void 0, void 0, function () {
        var score, _i, questions_1, q, correct;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    console.log("🎉 Bem-vindo ao Duolingo Alemão no Terminal!");
                    console.log("Vamos testar seu vocabulário em alemão.\n");
                    score = 0;
                    _i = 0, questions_1 = questions;
                    _a.label = 1;
                case 1:
                    if (!(_i < questions_1.length)) return [3 /*break*/, 4];
                    q = questions_1[_i];
                    return [4 /*yield*/, askQuestion(q)];
                case 2:
                    correct = _a.sent();
                    if (correct)
                        score++;
                    _a.label = 3;
                case 3:
                    _i++;
                    return [3 /*break*/, 1];
                case 4:
                    console.log("\n\uD83C\uDFC1 Fim do jogo! Voc\u00EA acertou ".concat(score, " de ").concat(questions.length, " perguntas."));
                    rl.close();
                    return [2 /*return*/];
            }
        });
    });
}
startGame();
