const express = require("express");
const path = require("path");
const app = express();
const port = 3000;

const sequelize = require("./database");
const Projeto = require("./models/projeto");
const Disciplina = require("./models/disciplina");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(__dirname));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

let disciplinas = [
  "Algoritmos e Lógica de Programação",
  "Sistema Operacional",
  "Design Digital",
  "Desenvolvimento Web",
  "Banco de Dados",
  "Engenharia de Software",
  "Estrutura de Dados",
  "Matemática para Computação"
];

let projetos = [
  {
    titulo: "API - Exportação e Importação SP",
    descricao: "Aplicação web para análise dos dados de exportação e importação do Estado de São Paulo.",
    link: "https://github.com/Templasan/DSM---Projeto-de-API-1-Semestre",
    concluido: true,
  },
  {
    titulo: "Plataforma Integrada de Gestão",
    descricao: "Proposta de Plataforma Integrada para Gestão Administrativa.",
    link: "https://github.com/gustasvos/kingfisher-fatec-api.git",
    concluido: false,
  },
];

const tecnologias = ["HTML", "CSS", "JavaScript", "Python", "Figma", "TypeScript", "Node.js"];

app.get("/", (req, res) => {
  res.render("pages/index", { nome: "Laura Félix de Paula" });
});

app.get("/sobre", (req, res) => {
  const estudante = {
    nome: "Laura Félix de Paula",
    curso: "Desenvolvimento de Software Multiplataforma",
    instituicao: "FATEC São José dos Campos",
    ingresso: 2025,
  };
  res.render("pages/sobre", { estudante });
});

app.get("/disciplinas", async (req, res) => {
  const lista = await Disciplina.findAll();
  res.render("pages/disciplinas", { disciplinas: lista });
});

app.get("/projetos", async (req, res) => {
  const lista = await Projeto.findAll();
  res.render("pages/projetos", { projetos: lista });
});

app.post("/projetos", async (req, res) => {
  const { titulo, descricao, link } = req.body;
  await Projeto.create({ titulo, descricao, link });
  res.redirect("/projetos");
});

app.post("/projetos/:id/concluir", async (req, res) => {
  const { id } = req.params;
  await Projeto.update({ concluido: true }, { where: { id } });
  res.redirect("/projetos");
});

app.get("/contato", (req, res) => {
  const contato = {
    email: "lauriinha686@gmail.com",
    linkedin: "https://www.linkedin.com/in/laura-f-382985351",
    github: "https://github.com/lauraflx",
  };
  res.render("pages/contato", { contato });
});

app.get("/dashboard", async (req, res) => {
  const totalDisciplinas = await Disciplina.count();
  const projetosConcluidos = await Projeto.count({ where: { concluido: true } });

  res.render("pages/dashboard", {
    stats: {
      totalDisciplinas,
      projetosConcluidos,
      tecnologias,
    }
  });
});

sequelize
  .sync()
  .then(() => {
    console.log("Banco sincronizado!");
    app.listen(port, () =>
      console.log(`Servidor rodando em http://localhost:${port}`)
    );
  })
  .catch((err) => console.error("Erro ao conectar no MySQL:", err));
