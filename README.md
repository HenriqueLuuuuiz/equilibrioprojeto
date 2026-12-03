# Equilíbrio - Site de Autocuidado

Projeto Final de **Desenvolvimento de Interfaces 2/2026** (Prof. Dr. Felipe Batista da Silva)

**Autor:** Luiz Henrique Correia Bandeira  |  **RA:** 22610001

O que é?

O Equilíbrio é um site de autocuidado, desenvolvido como projeto acadêmico da disciplina de Desenvolvimento de Interfaces. Ele reúne dicas sobre sono, hidratação, alimentação, movimento, saúde mental e higiene e pele, com conteúdos para mulheres e homens e orientações para quem está começando na academia.

O site também oferece calculadoras de água diária e de IMC, sugestão de treino semanal, carrossel de hábitos, planos, formulário de contato, login simulado e recursos de acessibilidade. Foi feito com HTML, CSS e JavaScript puros, sem frameworks.

O que faz?

O Equilíbrio ajuda a pessoa a começar e manter uma rotina de autocuidado. Nele, é possível:

consultar os 6 pilares do autocuidado e uma rotina básica de 4 passos;
pesquisar dicas nas abas Mulheres e Homens;
calcular a quantidade diária de água e o IMC;
ver uma sugestão de treino de 2 a 5 dias por semana;
navegar por hábitos diários em um carrossel;
comparar planos e enviar uma mensagem de contato;
criar uma conta e entrar (simulação no navegador);
alternar entre modo claro e escuro e ajustar a acessibilidade.

Qual o valor/diferencial?

O diferencial é reunir, em um só lugar e com linguagem simples, informações e ferramentas práticas de autocuidado para diferentes perfis. O site dá atenção especial à acessibilidade, com tamanho de texto ajustável, alto contraste, escala de cinza, fonte para dislexia, guia de leitura, leitura em voz alta e navegação por teclado. Também se adapta a computadores e celulares.

> Aviso: o conteúdo é educativo e não substitui a avaliação de profissionais de saúde. Os planos e o formulário de contato são uma simulação acadêmica e nenhuma cobrança ou envio real é feito.

## Funcionalidades

- Cabeçalho fixo com menu de navegação responsivo, botão de **modo claro/escuro** e botão de **acessibilidade**
- Seção inicial (hero) com chamadas para ação e ilustração
- **Cartões** explicativos com imagem (6 pilares do autocuidado)
- Rotina de 4 passos e **perguntas frequentes** (elementos `details`)
- **Abas** (Mulheres / Homens) com navegação por setas do teclado e **campo de pesquisa** que filtra os cartões
- Seção de **academia** com dicas, calculadora de água, calculadora de IMC e montador de treino semanal
- **Carrossel** de hábitos com setas, pontos, pausa e autoplay
- **Três planos**: Gratuito (R$ 0), Essencial (R$ 29,90/mês) e Premium (R$ 49,90/mês)
- **Formulário de contato** com validação em JavaScript e mensagens de erro acessíveis
- **Rodapé** com links, aviso importante e créditos
- **Imagens** próprias em SVG (leves e sem direitos autorais de terceiros)

### Painel de acessibilidade

Aumentar e diminuir texto, alto contraste, escala de cinza, destacar links, ocultar imagens, cursor grande, guia de leitura, fonte para dislexia, mais espaçamento, pausar animações, leitura da página em voz alta e botão para restaurar tudo. As escolhas ficam salvas no navegador (`localStorage`).

## Estrutura de pastas

```
autocuidado/
├── index.html      estrutura e conteúdo da página
├── style.css       estilos, temas e responsividade
├── script.js       interatividade (tema, acessibilidade, abas, carrossel etc.)
├── README.md       esta documentação
└── img/            ilustrações em SVG
    ├── hero.svg  sono.svg  agua.svg  comida.svg
    └── movimento.svg  mente.svg  pele.svg  academia.svg
```

## Como executar

1. Baixe ou clone a pasta do projeto.
2. Abra o arquivo `index.html` em qualquer navegador moderno (Chrome, Edge, Firefox).
3. Não é necessário instalar nada nem ter internet.

## Passo a passo da construção

1. **Planejamento.** Defini o tema (autocuidado), o público (qualquer pessoa, com conteúdos para mulheres e homens) e os requisitos da atividade: cartões, abas, pesquisa, formulário, carrossel, imagens, modo claro/escuro, rodapé, WCAG e análise de contraste.
2. **Paleta de cores.** Escolhi verde-azulado (saúde e calma), lilás (cuidado e bem-estar emocional) e terracota (energia). Calculei a razão de contraste de cada par de cores para garantir o nível AA do WCAG.
3. **Estrutura em HTML semântico.** Usei `header`, `nav`, `main`, `section`, `article`, `figure` e `footer`, um único `h1` e hierarquia correta de títulos. Incluí `lang="pt-BR"`, textos alternativos nas imagens e links para pular direto ao conteúdo.
4. **Estilos em CSS.** Criei variáveis CSS (`--bg`, `--text`, `--primary` etc.) para os temas claro, escuro e alto contraste. O layout usa Grid e Flexbox, com abordagem responsiva e pontos de quebra em 960 px, 760 px e 600 px.
5. **Interatividade em JavaScript.**
   - Tema claro/escuro, respeitando a preferência do sistema e salvando a escolha.
   - Painel de acessibilidade, aplicando classes na tag `html` e guardando as opções.
   - Abas com padrão WAI-ARIA (setas, Home e End) e filtro de pesquisa que ignora acentos.
   - Calculadoras (água e IMC) com validação e montador de treino.
   - Carrossel com autoplay que pausa ao passar o mouse, ao focar e quando o usuário pede.
   - Botões de plano que preenchem o formulário de contato.
   - Validação do formulário com mensagens junto de cada campo e foco no primeiro erro.
6. **Ilustrações.** Desenhei oito imagens em SVG para dar identidade visual e evitar imagens pesadas ou com direitos autorais.
7. **Testes.** Testei no Google Chrome em tela de computador (1280 px) e de celular (390 px), com um roteiro automatizado de navegação (abas por teclado, pesquisa, calculadoras, carrossel, formulário, temas e painel de acessibilidade). O console do navegador não registrou erros e não houve rolagem horizontal.
8. **Documentação e versionamento.** Escrevi este README e o relatório em PDF, e organizei o projeto para ser publicado no GitHub.

## Padrão WCAG aplicado

| Critério (WCAG 2.2) | Como foi atendido |
|---|---|
| 1.1.1 Conteúdo não textual | Todas as imagens têm texto alternativo |
| 1.3.1 Informações e relações | HTML semântico, `label` ligado a cada campo, `fieldset`/`legend` no grupo de opções |
| 1.4.1 Uso de cor | Erros, itens indisponíveis dos planos e aba ativa não dependem só da cor |
| 1.4.3 Contraste mínimo | Todos os pares de cores testados com razão igual ou maior que 4,5:1 |
| 1.4.4 Redimensionar texto | Unidades relativas e botões de A+/A- no painel |
| 1.4.12 Espaçamento do texto | Opção de mais espaçamento entre linhas e letras |
| 2.1.1 Teclado | Todas as funções podem ser usadas pelo teclado |
| 2.2.2 Pausar, parar, ocultar | Carrossel com botão de pausa e opção para pausar animações |
| 2.4.1 Ignorar blocos | Links "Pular para o conteúdo" e "Ir para o menu" |
| 2.4.7 Foco visível | Contorno azul de 3 px em todos os elementos focáveis |
| 2.5.8 Tamanho do alvo | Botões e pontos do carrossel com pelo menos 24 x 24 px |
| 3.1.1 Idioma da página | `lang="pt-BR"` |
| 3.3.1 / 3.3.2 Erros e rótulos | Mensagens de erro em texto, com `role="alert"` e `aria-describedby` |
| 4.1.2 Nome, função e valor | Uso de `aria-expanded`, `aria-pressed`, `aria-selected`, `aria-current` e `role` |

Também foram respeitadas as preferências `prefers-color-scheme` e `prefers-reduced-motion` do sistema.

## Paleta de cores e contraste

| Função | Claro | Escuro |
|---|---|---|
| Fundo | `#F6FAF8` | `#0E1815` |
| Superfície (cartões) | `#FFFFFF` | `#16231F` |
| Texto | `#17302A` (13,4:1) | `#E9F3EF` (16,0:1) |
| Cor primária | `#1D6B58` (6,1:1) | `#6FD6B9` (10,3:1) |
| Secundária (lilás) | `#5A3E9B` (7,7:1) | `#C4B5FD` (9,8:1) |
| Destaque (terracota) | `#B4440B` (5,3:1) | `#FFB48A` (10,5:1) |

As razões de contraste são calculadas contra a cor de fundo. Todas passam no nível AA (mínimo 4,5:1) e várias no nível AAA (7:1).

## Versionamento com Git e GitHub

Comandos para publicar o projeto e mostrar a evolução das versões:

```bash
git init
git add index.html
git commit -m "feat: estrutura HTML semantica da pagina"
git add style.css img/
git commit -m "style: paleta, temas claro/escuro e layout responsivo"
git add script.js
git commit -m "feat: interatividade (acessibilidade, abas, carrossel, formulario)"
git add README.md
git commit -m "docs: adiciona README"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/equilibrio-autocuidado.git
git push -u origin main
```

## Limitações e melhorias futuras

- O formulário e os planos são simulações, pois o projeto não tem servidor.
- A leitura em voz alta usa a Web Speech API do navegador, que varia entre dispositivos.
- Os testes de acessibilidade foram feitos por roteiro automatizado e conferência manual de contraste. Uma próxima etapa seria testar com leitores de tela (NVDA, VoiceOver) e com usuários reais.
- Incluir tradução em Libras (por exemplo, com o VLibras) e um modo de impressão.

## Referências principais

- W3C. *Web Content Accessibility Guidelines (WCAG) 2.2*. https://www.w3.org/TR/WCAG22/
- W3C. *WAI-ARIA Authoring Practices Guide* (padrões de abas e carrossel). https://www.w3.org/WAI/ARIA/apg/
- Nielsen Norman Group. *10 Usability Heuristics for User Interface Design*. https://www.nngroup.com/articles/ten-usability-heuristics/
- MDN Web Docs. https://developer.mozilla.org/pt-BR/
- WebAIM. *Contrast Checker*. https://webaim.org/resources/contrastchecker/
- Brasil. *Lei nº 13.146/2015 (Lei Brasileira de Inclusão)*, art. 63.
