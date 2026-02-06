# 🐶 Meu Doguinho

Aplicação web desenvolvida com **Nuxt 4** que simula uma plataforma de adoção de cães, consumindo uma API pública para exibição de imagens reais.  
O projeto tem foco em **boas práticas de front-end**, organização de código e experiência do usuário.

---

## 🎯 Objetivo do Projeto

O **Meu Doguinho** foi criado com o objetivo de:

- Simular um sistema de adoção de cães  
- Demonstrar organização moderna de projetos front-end  
- Aplicar conceitos de **estado global**, **composables**, **services** e **consumo de API**  
- Servir como **projeto de portfólio**
---

## 🧩 Funcionalidades

- 🐕 Exibição de cães gerados por API pública  
- 🎲 Banner com imagem aleatória de cachorro  
- 🐾 Listagem de cães disponíveis para adoção  
- ✅ Marcação de cães adotados  
- 🎨 Efeito visual (preto e branco) ao adotar um cão  
- 📱 Layout responsivo (mobile, tablet e desktop)  
- ⚡ Navegação SPA com **NuxtLink**

---

## 🛠️ Tecnologias Utilizadas

- **Nuxt 4** – Framework Vue moderno  
- **Vue 3 (Composition API)**  
- **Pinia** – Gerenciamento de estado global  
- **Tailwind CSS** – Estilização utilitária  
- **Composables** – Reutilização de lógica  
- **Services** – Abstração de consumo de API  
- **Dog CEO API** – Imagens reais de cães

---

## 🗂️ Estrutura do Projeto

```bash
meu-doguinho/
├── assets/
├── components/
│   ├── Header.vue
│   ├── Footer.vue
│   └── BannerAdopt.vue
├── composables/
│   └── useDog.ts
├── services/
│   └── dogService.ts
├── stores/
│   └── dogStore.ts
├── pages/
│   ├── index.vue
│   └── adoptDog.vue
├── layouts/
│   └── default.vue
└── app.vue
```

---

## 🔁 Arquitetura Utilizada

### 📌 Services
Responsáveis por centralizar o consumo da API externa.

```ts
dogService.getRandomDog()
```

### 📌 Composables
Camada de lógica reutilizável entre páginas e componentes.

```ts
useDog()
```

### 📌 Pinia
Gerencia o estado global de cães adotados.

```ts
useDogStore()
```

---

## 🌐 API Utilizada

- **Dog CEO API**

Endpoint:

```txt
https://dog.ceo/api/breeds/image/random
```

---

## ▶️ Como Executar o Projeto

```bash
# Instalar dependências
pnpm install

# Rodar o projeto
pnpm run dev
```

Acesse no navegador:

```txt
http://localhost:3000
```

---

## 📚 Aprendizados Aplicados

- Organização de projetos em Nuxt  
- Separação de responsabilidades (Service / Composable / Store)  
- Consumo de API REST  
- Gerenciamento de estado com Pinia  
- Layout responsivo com Tailwind  
- Boas práticas de front-end moderno

---



## 👨‍💻 Autor

**Jhoseph Maurício**  
Front-end Developer | Analista de Sistemas  
Licenciatura em Matemática (cursando)

