# Sistema de Login Simples

## Integrantes do Grupo

* **Dherick Bruçó Rodrigues** – 2420038
* **Edinelson Barbosa Filho** – 2420937
* **Maxwell Anabil M. Da Silva** – 2410101
* **Marcelo Vinícius Assunção Santos** – 2420150

---

# Descrição do Projeto

Este projeto consiste em um **sistema simples de autenticação de login**, composto por **frontend e backend**, onde o usuário informa seu **usuário e senha** e o sistema valida as credenciais no servidor.

O backend verifica se os dados enviados estão corretos e retorna códigos HTTP apropriados:

* **200 (OK)** → Login realizado com sucesso
* **401 (Unauthorized)** → Credenciais inválidas
* **400 (Bad Request)** → Requisição incorreta

O projeto foi desenvolvido **sem utilização de banco de dados**, utilizando credenciais estáticas.

---

# Tecnologias Utilizadas

## Frontend

* HTML5
* CSS3
* JavaScript

## Backend

* Node.js
* Express.js

---

# Estrutura do Projeto

```
ProjetoLogin
│
├── Backend
│   ├── node_modules
│   ├── package.json
│   └── server.js
│
├── Frontend
│   ├── index.html
│   ├── style.css
│   └── script.js
│
└── README.md
```

---

# Como Executar o Projeto

## 1. Executar o Backend

1. Abra o terminal na pasta **Backend**
2. Instale as dependências:

```
npm install
```

3. Execute o servidor:

```
node server.js
```

Se tudo estiver correto, aparecerá no terminal:

```
Servidor rodando na porta 3000
```

---

## 2. Executar o Frontend

1. Abra a pasta **Frontend**
2. Abra o arquivo **index.html** no navegador.

---

# Credenciais para Teste

Usuário:

```
admin
```

Senha:

```
123
```

---

# Funcionamento do Sistema

1. O usuário digita o **usuário e senha** na interface.
2. O frontend envia uma requisição **POST /login** para o backend.
3. O backend valida as credenciais.
4. O sistema retorna uma mensagem informando se o login foi **aceito ou rejeitado**.