# 🌤️ ClimaBR

## Sobre o Projeto

O ClimaBR é uma aplicação desenvolvida para a disciplina de Técnicas de Integração de Sistemas.

O sistema permite consultar informações climáticas de cidades brasileiras e listar cidades por estado, utilizando a integração com APIs públicas para obtenção dos dados.

O objetivo do projeto é demonstrar a comunicação entre sistemas através de APIs REST, além da construção de uma aplicação full stack utilizando React, Node.js e TypeScript.

---

## Funcionalidades

* Consulta do clima atual de cidades brasileiras
* Busca de cidades por estado (UF)
* Exibição de temperatura, vento e condição climática
* Interface responsiva para desktop e dispositivos móveis
* Tratamento de erros e validações

---

## Tecnologias Utilizadas

### Front-end

* React
* TypeScript
* Vite
* Tailwind CSS

### Back-end

* Node.js
* Express
* TypeScript
* Axios

### APIs Consumidas

* BrasilAPI
* IBGE
* Open-Meteo

---

## Estrutura do Projeto

client/

* components
* hooks
* pages
* types

server/

* controllers
* services
* routes
* middleware
* types

---

## Como Executar

### Instalar dependências

```bash
npm install
```

### Executar o projeto

```bash
npm run dev
```

Após iniciar:

Frontend:
http://localhost:3000

Backend:
http://localhost:3001

---

## Endpoints Principais

### Buscar clima

```http
GET /api/v1/clima/:cidade?uf=XX
```

Exemplo:

```http
GET /api/v1/clima/Fortaleza?uf=CE
```

### Listar cidades

```http
GET /api/v1/cidades/:uf
```

Exemplo:

```http
GET /api/v1/cidades/CE
```

---

## Aprendizados

Durante o desenvolvimento deste projeto foram aplicados conceitos como:

* Integração entre sistemas utilizando APIs REST
* Consumo de serviços externos
* Desenvolvimento Full Stack
* Organização de código em camadas
* Uso de TypeScript
* Tratamento de erros e validações

---

## Autor

Daniel Carneiro

Projeto desenvolvido para fins acadêmicos na disciplina de Técnicas de Integração de Sistemas.
