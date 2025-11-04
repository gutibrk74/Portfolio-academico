// 1. Importação das dependências 
const express = require('express');
const bodyParser = require('body-parser');
const methodOverride = require('method-override');
const path = require('path');
const app = express();
const PORT = 3000;

// 2. Configuração do App
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middlewares
app.use(express.static(path.join(__dirname, 'public'))); // Serve arquivos estáticos (CSS, JS do cliente)
app.use(bodyParser.urlencoded({ extended: true }));
app.use(methodOverride('_method')); // Permite usar PUT e DELETE via formulários

// 3. "Banco de Dados" em memória (Baseado no script.js original)
let projetos = [
  {
    nome: "Landing Page Responsiva",
    descricao: "Site moderno e totalmente responsivo feito em HTML, CSS e JavaScript.",
    link: "#"
  },
  {
    nome: "Sistema de Gestão de Cursos",
    descricao: "Aplicação completa em JavaFX com integração ao MySQL.",
    link: "#"
  },
  {
    nome: "API com Node.js e Express",
    descricao: "Backend RESTful com autenticação JWT e CRUD completo.",
    link: "#"
  }
];

// 4. Rotas do CRUD (GET, POST, PUT, DELETE)

// Rota Principal (R)ead: Listar todos os projetos
// Baseado na rota principal do PDF
app.get('/', (req, res) => {
  res.render('index', { 
    projetos: projetos,
    pageTitle: "Portfólio — Gustavo Felipe Morais" 
  });
});

// Rota (C)reate: Exibir o formulário para criar um novo projeto
// Baseado na rota /cliente/novo
app.get('/projetos/novo', (req, res) => {
  res.render('novo-projeto', { pageTitle: "Adicionar Novo Projeto" });
});

// Rota (C)reate: Receber os dados do novo projeto
// Baseado na rota POST /cliente 
app.post('/projetos', (req, res) => {
  const novoProjeto = {
    nome: req.body.nome,
    descricao: req.body.descricao,
    link: req.body.link
  };
  projetos.push(novoProjeto);  // Adiciona o item à lista
  res.redirect('/');
});

// Rota (U)pdate: Exibir o formulário para editar um projeto
// Baseado na rota /cliente/:id/editar
app.get('/projetos/:id/editar', (req, res) => {
  const id = req.params.id;
  res.render('editar-projeto', { 
    projeto: projetos[id], 
    id: id,
    pageTitle: "Editar Projeto"
  });
});

// Rota (U)pdate: Receber os dados atualizados do projeto
// Baseado na lógica do PUT /itens/:id 
app.put('/projetos/:id', (req, res) => {
  const id = req.params.id;
  const projetoAtualizado = {
    nome: req.body.nome,
    descricao: req.body.descricao,
    link: req.body.link
  };
  projetos[id] = projetoAtualizado;  // Atualiza o item na lista
  res.redirect('/');
});

// Rota (D)elete: Excluir um projeto
// Baseado na lógica do DELETE /itens/:id
app.delete('/projetos/:id', (req, res) => {
  const id = req.params.id; 
  projetos.splice(id, 1); // Remove o item da lista
  res.redirect('/');
});


// 5. Iniciar o Servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`); 
});