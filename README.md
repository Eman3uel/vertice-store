# ▲ VÉRTICE — Loja Virtual (E-commerce)

Projeto desenvolvido como atividade avaliativa final da disciplina de **Criação de Sites** no curso Técnico em Informática. A aplicação simula uma loja virtual completa de moda urbana e sustentável, permitindo navegar pelo catálogo, filtrar produtos, gerenciar o carrinho de compras e simular o processo completo de checkout.

## Funcionalidades Implementadas

- **Catálogo Dinâmico e Categorias:** Exibição de produtos com imagem, nome, descrição e preço, organizados por categorias (*Camisetas, Moletons & Jaquetas, Calças e Acessórios*).
- **Busca em Tempo Real:** Filtro instantâneo por nome ou descrição do produto.
- **Detalhes do Produto:** Modal interativo exibindo informações ampliadas da peça selecionada.
- **Carrinho de Compras Persistente:** Adição, remoção, controle de quantidade, cálculo automático do subtotal e persistência de dados utilizando `localStorage`.
- **Checkout com API ViaCEP:** Preenchimento automático de endereço (logradouro, bairro, cidade e UF) a partir do CEP informado pelo cliente, utilizando requisições assíncronas (`fetch` / `async-await`).
- **Simulação de Pagamento:** Suporte para **PIX** (com 5% de desconto aplicado automaticamente), **Cartão de Crédito** (com simulação de parcelamento em até 6x sem juros) e **Cartão de Débito**.
- **Design Responsivo:** Interface adaptada para dispositivos móveis e desktops.

## 🛠️ Tecnologias Utilizadas

- **HTML5** (Estrutura semântica)
- **CSS3** (Estilização, Flexbox, CSS Grid, variáveis CSS e Media Queries)
- **JavaScript (ES6+)** (Manipulação do DOM, métodos de array, eventos, `localStorage` e consumo de API REST)
- **Git & GitHub** (Controle de versão e hospedagem do código-fonte)

## 📁 Estrutura de Pastas

```text
vertice-store/
├── index.html          # Estrutura principal da loja, modais e checkout
├── css/
│   └── style.css       # Identidade visual e responsividade
├── js/
│   ├── produtos.js     # Base de dados (array de objetos) dos produtos
│   └── app.js          # Lógica do carrinho, filtros, ViaCEP e pagamentos
└── README.md           # Documentação do projeto