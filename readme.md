# Portfólio Acadêmico – Node.js + Sequelize + MySQL

Este é um **Portfólio Acadêmico** desenvolvido com:

* **Node.js**
* **Express**
* **EJS**
* **MySQL**
* **Sequelize**

O projeto contém páginas como **Início**, **Sobre Mim**, **Projetos**, **Contato** e uma área administrativa para gerenciar conteúdo.

---

# 1. Pré-requisitos

Instale:

* **Node.js (v18+)**
* **NPM**
* **MySQL Server**

Verifique a instalação:

node -v
npm -v

---

# 2. Configuração do Banco de Dados (MySQL)

## 2.1 Criar o banco de dados

Abra o MySQL **via CMD**:

mysql -u root -p

Depois crie o banco:

CREATE DATABASE portfolio;

Pronto! Este será o banco usado pelo Sequelize.

---

# 3. Configuração do Sequelize

No arquivo:

database/config.js

Certifique-se de que as credenciais da sua máquina estejam corretas:

module.exports = {
  development: {
    username: "root",
    password: "",
    database: "portfolio",
    host: "localhost",
    dialect: "mysql"
  }
};

> Se você usar outra porta do MySQL (ex: 3310), adicione:
> `port: 3310`

---

## 3.1 Conexão (database/index.js)

O arquivo que inicializa a conexão deve estar assim:

const { Sequelize } = require("sequelize");
const config = require("./config").development;

const sequelize = new Sequelize(
  config.database,
  config.username,
  config.password,
  {
    host: config.host,
    dialect: config.dialect,
    port: config.port || 3306
  }
);

sequelize
  .authenticate()
  .then(() => console.log("✔ Conectado ao MySQL"))
  .catch((err) => console.log("Erro ao conectar ao MySQL:", err));

module.exports = sequelize;

---

# 4. Models

Crie suas models dentro de:

database/models/

Exemplo (Disciplina):

const { DataTypes } = require("sequelize");
const sequelize = require("../index");

const Disciplina = sequelize.define("Disciplina", {
  nome: {
    type: DataTypes.STRING,
    allowNull: false
  },
  status: {
    type: DataTypes.STRING,
    allowNull: false
  }
});

module.exports = Disciplina;

Exemplo (Projeto):

const { DataTypes } = require("sequelize");
const sequelize = require("../index");

const Projeto = sequelize.define("Projeto", {
  titulo: {
    type: DataTypes.STRING,
    allowNull: false
  },
  descricao: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  link: {
    type: DataTypes.STRING
  }
});

module.exports = Projeto;

---

# 5. Sincronizar tabelas automaticamente

No seu **app.js** (ou server.js):

const sequelize = require("./database/index");
require("./database/models/Disciplina");
require("./database/models/Projeto");

sequelize
  .sync()
  .then(() => console.log("✔ Tabelas sincronizadas"))
  .catch((err) => console.log("Erro ao sincronizar tabelas:", err));

---

# 6. Rodando o Projeto

No terminal, execute:

### Instalar dependências

npm install

### Rodar com Node

node app.js

### Rodar com nodemon (se tiver instalado)

nodemon app.js

### Scripts npm

npm start
npm run dev

---

# 7. Se estiver tudo certo…

O terminal mostrará:


✔ Conectado ao MySQL
Servidor rodando em http://localhost:3000

Agora é só acessar no navegador:

**[http://localhost:3000](http://localhost:3000)**