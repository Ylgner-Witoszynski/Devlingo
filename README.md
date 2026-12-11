# 🟨 Devlingo — Aprenda Programação como no Duolingo

> Uma plataforma gamificada para aprender **JavaScript** e conceitos de desenvolvimento — com XP, lições, feedback visual e trilha de progresso.

🔗 **Acesse o projeto:** [https://devlingo-ten.vercel.app](https://devlingo-ten.vercel.app)

---

## 📸 Prévia do Projeto

### ⏳ Carregamento

![Carregamento](./img/Loading.png)

### 🏠 Tela de Login

![Login](./img/Login.png)

### 📚 Trilha de Lições

![Home](./img/Home.png)

### ⭐ Sistema de Conclusão

![Finish](./img/Finish.png)

### 📖 Tela da Lição

![Lesson](./img/Lesson.png)

---

## ✨ O que é o Devlingo?

O **Devlingo** é uma plataforma educacional inspirada no Duolingo, mas criada para **desenvolvedores iniciantes** aprenderem JavaScript e lógica de forma divertida e progressiva.

A aplicação possui:

✔ Gamificação

✔ Lições organizadas

✔ Feedback imediato

✔ Progresso salvo

✔ Trilha visual interativa

✔ Mascote próprio

✔ Sistema de login / cadastro

✔ Integração com Supabase

---

## 🎮 Funcionalidades Principais

### 📌 1. Autenticação

* Login e cadastro com Supabase
* Rotas protegidas `ProtectedRoute`
* Persistência de sessão

### 📌 2. Módulos e lições

* Lições mockadas através do arquivo `lessonsData.ts`
* Cada lição possui:

  * Pergunta
  * Alternativas
  * Resposta correta
  * Pontuação

### 📌 3. Sistema de feedback

* Pop-up de acerto/erro
* Mensagens personalizadas
* Animações visuais

### 📌 4. Trilha de aprendizado

* Mapa de módulos (type: node-based)
* Estrelas que indicam progresso
* Travamento de lições ainda não concluídas

### 📌 5. Salvamento de progresso

* Progresso salvo automaticamente no banco via:

  ```ts
  saveLessonsScore()
  ```
* Usuário pode sair e continuar de onde parou

### 📌 6. UI moderna

* Mascote Devlingo em pixel-art
* Tela de loading animada
* Padrão visual próprio inspirado no Duolingo

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia       | Uso                              |
| ---------------- | -------------------------------- |
| **React + Vite** | Base da aplicação / renderização |
| **TypeScript**   | Tipagem e segurança              |
| **CSS**          | Estilização completa             |
| **Supabase**     | Auth e persistência dos dados    |
| **Node.js**      | Ambiente de execução             |
| **React Hooks**  | Contextos e estados globais      |

---

## 📁 Estrutura do Projeto

```
devlingo/
├── public/
│   └── vite.svg
├── src/
│   ├── assets/
│   │   └── images/
│   ├── components/
│   ├── contexts/
│   ├── hooks/
│   ├── mocks/
│   ├── pages/
│   ├── services/
│   ├── styles/
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

> A demo pública abre na tela de login e não fornece uma conta de demonstração.

## ▶️ Como rodar o projeto localmente

### 1. Clone o repositório

```bash
git clone https://github.com/Ylgner-Witoszynski/Devlingo.git
cd Devlingo
```

### 2️⃣ Instale as dependências

```bash
npm install
```

### 3. Configure o Supabase

Copie `.env.example` para `.env.local` e preencha os valores do seu projeto Supabase:

```env
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua-chave-anon-publica
```

Use somente a chave pública `anon`/publishable no front-end; nunca coloque a chave `service_role` neste projeto.

O código espera estas tabelas:

- `user_profiles`: `id`, `name`, `email`, `total_xp`
- `lesson_scores`: `id`, `user_id`, `lesson_id`, `correct_answers`, `wrong_answers`, `xp_earned`, `completed_at`

Este repositório não inclui migrações SQL. Configure as tabelas e políticas de acesso no Supabase antes de usar o app.

### 4. Execute o projeto

```bash
npm run dev
```

Acesse:

```
http://localhost:5173
```

Para verificar o código localmente, os scripts disponíveis são:

```bash
npm run lint
npm run build
```

---

## 🎯 Objetivo do Projeto

O Devlingo foi criado para:

* Treinar **lógica de programação**
* Ensinar desenvolvedores iniciantes de forma leve e gamificada
* Criar uma interface visual amigável e intuitiva
* Servir como **projeto de portfólio profissional**

---

## 🧑‍💻 Autor

Desenvolvido por **Ylgner Witoszynski**
Focado em front-end, experiências educativas e interfaces gamificadas.
