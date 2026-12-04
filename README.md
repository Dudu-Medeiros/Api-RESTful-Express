# 🎬 Movies API — RESTful

API RESTful desenvolvida com *Node.js, TypeScript, Express e MongoDB*, com o objetivo de gerenciar informações de filmes por meio de operações HTTP.

O projeto tem como finalidade aplicar conceitos de desenvolvimento Back-End, arquitetura de aplicações, integração com banco de dados, validação de dados e tratamento de erros.

## 🚀 Tecnologias utilizadas

- *Node.js* — Ambiente de execução JavaScript.
- *TypeScript* — Tipagem estática e maior segurança no desenvolvimento.
- *Express* — Framework para construção da API.
- *MongoDB Atlas* — Banco de dados NoSQL em nuvem.
- *Winston* — Gerenciamento de logs da aplicação.
- *Morgan* — Registro de requisições HTTP.

## 📌 Funcionalidades

O projeto tem como objetivo disponibilizar operações para gerenciamento de filmes:

- [x] Configuração inicial do projeto.
- [x] Integração com Express.
- [x] Criação de rota de teste.
- [x] Configuração do MongoDB Atlas.
- [x] Integração com banco de dados.
- [x] Gerenciamento de variáveis de ambiente.
- [x] Configuração do Winston.
- [x] Configuração do Morgan.
- [ ] Criação do Model de filmes.
- [ ] Implementação do Controller.
- [ ] Cadastro de filmes.
- [ ] Validação de dados.
- [ ] Tratamento centralizado de erros.
- [ ] Consulta de filmes por ID.
- [ ] Listagem de filmes.
- [ ] Remoção de filmes.
- [ ] Atualização de filmes.

## 📁 Estrutura do projeto

A estrutura será organizada para separar as responsabilidades da aplicação.

text
src/
├── config/
├── controllers/
├── middlewares/
├── models/
├── routes/
├── app.ts
└── server.ts

.env
.env.example
.gitignore
package.json
tsconfig.json


Estrutura de referência, sujeita à organização final do projeto.

## ⚙️ Configuração e instalação

### 1. Clone o repositório

bash
git clone <URL_DO_REPOSITORIO>


### 2. Acesse o diretório

bash
cd <NOME_DO_PROJETO>


### 3. Instale as dependências

bash
npm install


### 4. Configure as variáveis de ambiente

Crie um arquivo .env na raiz do projeto:

env
PORT=3000
MONGODB_URI=sua_string_de_conexao


Utilize o arquivo .env.example como referência, caso disponível.

### 5. Execute a aplicação

Utilize o script de desenvolvimento configurado no package.json.

bash
npm run dev


Os comandos de execução devem corresponder aos scripts efetivamente configurados no projeto.

## 🔗 Endpoints

Os endpoints serão documentados conforme a implementação das funcionalidades.

| Método HTTP | Endpoint | Descrição |
|---|---|---|
| GET | /filmes | Listar filmes |
| GET | /filmes/:id | Buscar filme por ID |
| POST | /filmes | Cadastrar filme |
| PUT | /filmes/:id | Atualizar filme |
| DELETE | /filmes/:id | Remover filme |

Endpoints previstos para a implementação do CRUD.

## 🧪 Testes

As requisições podem ser realizadas utilizando ferramentas como Postman ou Insomnia, permitindo verificar os retornos HTTP e o comportamento dos endpoints.

## 📚 Objetivos de aprendizagem

- Desenvolver APIs RESTful utilizando TypeScript.
- Trabalhar com requisições e respostas HTTP.
- Aplicar separação de responsabilidades entre Models, Controllers e Middlewares.
- Integrar aplicações Node.js com MongoDB.
- Implementar validação e tratamento de erros.
- Trabalhar com logs e monitoramento de requisições.

## 👨‍💻 Autor

*Eduardo Guilherme M. Antonino*

Estudante de Sistemas de Informação e desenvolvedor com foco em desenvolvimento de software e aplicações web.

[GitHub](https://github.com/Dudu-Medeiros)
