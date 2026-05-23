# 🐟 Pescaria Neurodivergente - Documentação do Projeto

Este documento descreve a estrutura de pastas e a função de cada arquivo no projeto.

## 📂 Estrutura de Diretórios

### 📦 Raiz do Projeto

- **`node_modules/`**:
  - **Função:** Contém todas as bibliotecas baixadas (como o React).
  - **Nota:** Nunca mexa aqui. É gerenciado automaticamente.
- **`public/`**:
  - **Função:** Arquivos estáticos que são servidos diretamente ao navegador.
  - **`favicon.ico`**: O íconezinho que aparece na aba do navegador.
  - **`index.html`**: O arquivo base onde o React "desenha" o site. É aqui que o jogo é injetado.
- **`package.json`**:
  - **Função:** O "RG" do projeto. Lista o nome, versão e quais bibliotecas o projeto usa.
- **`package-lock.json`**:
  - **Função:** Garante que as versões das bibliotecas sejam exatas para todos que baixarem o projeto.

---

### 📂 Pasta `src/` (Source - Código Fonte)

Aqui é onde você trabalha.

#### 📁 `src/components/`

- **`FishingGames.js`** (ou `fishing-game.js`):
  - **Função:** O CÉREBRO do jogo. Contém toda a lógica (peixes, gato, pontuação), o desenho (SVG) e o comportamento.
- **`FishingGames.css`**:
  - **Função:** Arquivo de estilo específico para o componente (se não estiver usando o global). _Atualmente em desuso se estivermos usando o `src/css/style.css`._

#### 📁 `src/css/`

- **`style.css`**:
  - **Função:** O estilo VISUAL principal. Cores, tamanhos, animações e layout do jogo estão aqui.
- **`normalize.css`** & **`reset.css`**:
  - **Função:** Servem para "zerar" os estilos do navegador (tirar margens padrões) para que o jogo fique igual no Chrome, Edge, Safari, etc.

#### 📁 `src/js/` (Provável Lixo/Rascunho)

- **`audiosys.js`**: Provavelmente criado para gerenciar sons futuramente.
- **`fishactor.js`**: Provavelmente criado para separar a lógica do peixe.
- **`game.js`**: Provavelmente criado para lógica geral.
  - _Nota: Se esses arquivos estão em branco, eles não estão sendo usados e podem ser apagados._

#### 📄 Arquivos Raiz do `src/`

- **`App.js`**:
  - **Função:** O componente "Pai". Ele serve apenas para chamar o seu jogo (`FishingGame`) e colocá-lo na tela.
- **`index.js`**:
  - **Função:** A porta de entrada. Ele pega o `App.js` e o coloca dentro do `index.html`.

---
