# Comida Sem Fronteiras - Backend

Este projeto é o backend da aplicação Comida Sem Fronteiras, desenvolvido com NestJS e MongoDB. Ele fornece APIs REST para gerenciamento de ONGs, integração com mapas.

## Sumário

- [Sobre o Projeto](#sobre-o-projeto)
- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [Instalação](#instalação)
- [Configuração](#configuração)
- [Scripts Disponíveis](#scripts-disponíveis)
- [Testes](#testes)
- [Documentação da API](#documentação-da-api)
- [Docker](#docker)
- [Contribuição](#contribuição)

## Sobre o Projeto

O backend gerencia dados de ONGs, usuários e integrações externas, como mapas. Utiliza validação robusta, autenticação e segue boas práticas de desenvolvimento.

## Tecnologias Utilizadas

- [NestJS](https://nestjs.com/) (Node.js framework)
- [MongoDB](https://www.mongodb.com/)
- [Mongoose](https://mongoosejs.com/)
- [Swagger](https://swagger.io/) (documentação de API)
- [Docker](https://www.docker.com/)
- [Jest](https://jestjs.io/) (testes)

## Instalação

### Pré-requisitos

- Node.js >= 18
- MongoDB
- Docker 

### Passos

1. Clone o repositório:
   ```bash
   git clone https://github.com/seu-usuario/comida-sem-fronteiras-back.git
   cd comida-sem-fronteiras-back
   ```
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Configure as variáveis de ambiente (crie um arquivo `.env` se necessário).
4. Execute a aplicação:
   ```bash
   npm run start:dev
   ```

## Configuração

Adicione suas variáveis de ambiente no arquivo `.env`. Exemplos:

```
MONGO_URI=mongodb://localhost:27017/comida-sem-fronteiras
PORT=3000
```

## Scripts Disponíveis

- `npm run start` - Inicia o servidor
- `npm run start:dev` - Inicia em modo desenvolvimento
- `npm run build` - Compila o projeto
- `npm run test` - Executa os testes

## Testes

Para rodar os testes:

```bash
npm run test
```
```

## Documentação da API

Acesse a documentação Swagger em:

```
http://localhost:3000/api
```

## Docker

Para rodar o projeto com Docker:

```bash
docker build -t comida-sem-fronteiras-back .
docker run -p 3000:3000 comida-sem-fronteiras-back
```

## Contribuição

1. Fork este repositório
2. Crie uma branch: `git checkout -b minha-feature`
3. Commit suas alterações: `git commit -m 'Minha feature'`
4. Push para o branch: `git push origin minha-feature`
5. Abra um Pull Request

