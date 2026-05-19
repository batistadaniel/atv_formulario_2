// importa express para iniciar servidor
import express from 'express';
// cors para lidar com bloqueios
import cors from 'cors';
// Importa o body-parser para tratar dados de formulários POST
import bodyParser from 'body-parser';
// importa o path para os caminhos
import path from 'path';

// importa para criar __dirname no ES Module
import { fileURLToPath } from 'url';

// cria __filename e __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// defini a porta
const PORT = 3000;

// inicia o servidor
const app = express();
app.use(cors())

// Configura para ler JSON
// app.use(express.json());

// Configura o body-parser para ler dados do corpo da requisição
app.use(bodyParser.urlencoded({ extended: true }));

// Configura o body-parser para JSON
app.use(bodyParser.json());

// Servir arquivos estáticos (como o HTML dos formulários)
app.use(express.static(path.join(__dirname, "public")));

// Rota principal
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.post('/calculo', (req, res) => {
  // extrai as informacoes do corpo da requisicao
  const { nome, nota1, nota2 } = req.body;
  // lista com as situacoes
  const situacoes = ["Aprovado", "Exame Final", "Reprovado"];

  // calculo da media
  const media = (Number(nota1) + Number(nota2)) / 2;
  // frescuragem para a situacao do aluno. funcionou ta valendo rsrs
  const situacaoAluno = (media >= 6) ? situacoes[0] : (media >= 2) && (media < 6) ? situacoes[1] :  situacoes[2]

  // enviando para usar no front
  res.send(`
    Nome do aluno: ${nome} <br>
    Nota do 1º Bimestre: ${nota1} <br>
    Nota do 2º Bimestre: ${nota2} <br>
    Média: ${media} <br>
    Situacao do aluno: ${situacaoAluno}
  `);

  res.json(media)
});

// liga na porta definida
app.listen(3000, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});