# PokéCards TCG

Portal acadêmico de cartas colecionáveis digitais de Pokémon, desenvolvido com HTML5, CSS3 e JavaScript ES6. As coleções Fogo, Água, Terra e Planta são geradas com dados da PokéAPI, uma API REST pública com respostas JSON e sem chave de acesso.

## Executar

Abra `index.html` no navegador ou use o Live Server do VS Code. É necessária conexão com a internet para consultar a API e carregar as artes. Substitua os seis cartões provisórios da equipe pelos dados reais (cinco ou seis pessoas). Não são necessários Node.js ou instalações de dependências para o site.

## Requisitos funcionais (RF)

| Código | Requisito |
|---|---|
| RF01 | Consultar o endpoint de cada tipo elemental e renderizar dinamicamente pelo menos seis cartas da categoria. |
| RF02 | Permitir a navegação entre a Home, as quatro coleções e a página da equipe. |
| RF03 | Exibir nome, ID, imagem oficial, tipos, altura e peso de cada Pokémon. |
| RF04 | Exibir o HP base e uma barra visual do atributo em cada carta. |
| RF05 | Exibir mensagem de carregamento enquanto as requisições estiverem em andamento. |
| RF06 | Informar ao visitante falhas de conexão ou respostas HTTP inválidas, orientando a recarregar a página. |
| RF07 | Apresentar foto, nome completo, papel ágil, atribuições técnicas e GitHub de cada integrante. |
| RF08 | Apresentar na Home o propósito, as tecnologias e o acesso às quatro coleções. |

## Requisitos não funcionais (RNF)

| Código | Requisito |
|---|---|
| RNF01 | O grid de cartas deve ter três colunas no desktop, duas em tablets e uma em smartphones. |
| RNF02 | Utilizar HTML5 semântico, com header, nav, main, section, article e footer quando aplicável. |
| RNF03 | Separar os estilos em global.css, cards.css e temas.css e manter a integração centralizada em api.js. |
| RNF04 | Fazer as seis consultas de detalhes simultaneamente com Promise.all e async/await. |
| RNF05 | Garantir navegação por caminhos relativos, sem links internos quebrados, e consistência do menu e rodapé. |
| RNF06 | Utilizar textos alternativos em imagens informativas, contraste legível e indicação textual dos estados de carregamento e erro. |

## Regras de negócio (RN)

| Código | Regra |
|---|---|
| RN01 | Dividir a altura em decímetros e o peso em hectogramas por 10, exibindo metros e quilogramas com uma casa decimal. |
| RN02 | Exibir os nomes dos Pokémon e seus tipos em letras maiúsculas, com o ID precedido de #. |
| RN03 | Associar Fogo a fire, Água a water, Terra a ground e Planta a grass; selecionar os seis primeiros resultados de cada tipo. |
| RN04 | Priorizar a ilustração oficial de sprites.other['official-artwork'].front_default; se indisponível, utilizar o sprite padrão ou o logo como imagem substituta. |
| RN05 | A barra de HP deve representar o valor base de HP retornado pela API, utilizando escala de 0 a 255; não representa HP de uma partida. |
| RN06 | A página da equipe deve apresentar cinco ou seis integrantes reais. |

## Cronograma interno proposto

Carga estimada: 20 horas por integrante. Substituir os papéis pelos nomes reais. Os marcos de 08/12, 10/12 e 15/12/2026 são os prazos oficiais; a tabela abaixo é uma proposta de planejamento, não comprovação de horas realizadas.

| Responsável (papel) | Marco 1 — 08/12 | Marco 2 — 10/12 | Marco 3 — 15/12 | Total |
|---|---|---|---|---|
| Líder / Scrum Master | Kanban e divisão (5h) | Repo e colaboradores (6h) | Revisões, integração e entrega (9h) | 20h |
| Vice / Product Owner | Requisitos e Home (8h) | Wireframe e aceite (7h) | Validação dos requisitos (5h) | 20h |
| Dev HTML | Planejamento de páginas (4h) | Home, equipe e nav (8h) | Quatro páginas e links (8h) | 20h |
| Dev CSS | Paletas e layout (4h) | CSS global e protótipo (6h) | Cards, temas, responsividade (10h) | 20h |
| Dev integração | Estudo de endpoints (4h) | Teste de consultas (4h) | API, estados e conversões (12h) | 20h |
| QA / Reviewer | Critérios de aceite (4h) | Revisão de protótipo (5h) | Testes e revisão de PRs (11h) | 20h |

Caso a equipe tenha cinco pessoas, redistribuir HTML e CSS entre os integrantes, mantendo as responsabilidades e ajustando as horas.

## Histórias de usuário para GitHub Projects

Quadro sugerido: A fazer → Em andamento → Em revisão → Concluído. Criar os itens no GitHub Projects e atualizar o status real com a equipe.

| ID | História | Critério de aceite | Responsável sugerido |
|---|---|---|---|
| HU01 | Como visitante, quero acessar qualquer página pelo menu. | Seis destinos acessíveis a partir de cada página. | Dev HTML |
| HU02 | Como visitante, quero entender o portal na Home. | Propósito, PokéAPI, tecnologias e quatro coleções visíveis. | Dev HTML |
| HU03 | Como colecionador, quero escolher um elemento. | Seis cartas dinâmicas do tipo selecionado. | Dev integração |
| HU04 | Como colecionador, quero conhecer os atributos dos Pokémon. | Arte, ID, nome, tipos, medidas e HP visíveis. | Dev integração / CSS |
| HU05 | Como visitante, quero saber quando os dados estão carregando ou falham. | Estados de loading e erro visíveis nos testes. | Dev integração |
| HU06 | Como visitante no celular, quero visualizar as cartas sem rolagem horizontal. | Grid 3/2/1 conforme a largura. | Dev CSS |
| HU07 | Como visitante, quero conhecer os autores. | Cinco ou seis perfis reais com foto, papel, atribuições e GitHub. | Dev HTML / PO |
| HU08 | Como integrante, quero revisar mudanças antes da integração. | PR revisado por outro membro, sem commits diretos na main. | Líder / QA |

## Layout da Home

A Home possui um cabeçalho azul-marinho escuro com símbolo de Pokébola, nome PokéCards TCG e navegação Início, Fogo, Água, Terra, Planta e Equipe. O banner principal apresenta o título “Descubra o universo Pokémon”, uma descrição do portal, uma imagem do símbolo e o botão Explorar coleção, que direciona para a seção de elementos. Em seguida aparecem quatro cards de categorias com cores próprias, símbolo, descrição e link para as páginas correspondentes. A seção Sobre o projeto explica a PokéAPI (REST, JSON, CORS e ausência de chaves) e contém três cards sobre HTML5, CSS3 e JavaScript ES6. O rodapé apresenta o caráter acadêmico e o crédito à API. Em telas menores, o menu quebra em linhas, o banner fica vertical e as coleções se reorganizam em duas ou uma coluna.

## Wireframe

Abrir `docs/wireframe.svg` no navegador. Inclui Home, modelo das quatro coleções, página de equipe e anatomia da carta.

## Integração e GitHub

Endpoints: `https://pokeapi.co/api/v2/type/fire`, `water`, `ground`, `grass` (mesmo prefixo). O script seleciona seis itens com `.slice(0, 6)`, consulta cada URL em paralelo e renderiza as cartas.

Documentação: https://pokeapi.co/docs/v2

Usar branches por funcionalidade, commits semânticos e PRs com revisão de outro integrante. Exemplos: `feature/navbar`, `feature/home`, `feature/equipe`, `feature/cards`, `feature/api`, `docs/requisitos`. Não commitar diretamente na main.

## Checklist de entrega real

- [ ] Repositório público criado, colaboradores convidados e link enviado pelo líder ou vice.
- [ ] Quadro GitHub Projects criado e atualizado com histórias e responsáveis reais.
- [ ] README e cronograma revisados pela equipe.
- [ ] Fotos, nomes, funções e links reais inseridos na página equipe.
- [ ] Validar os seis cards de cada coleção com acesso à internet.
- [ ] Testar carregamento, falha HTTP e modo offline.
- [ ] Testar 3/2/1 colunas e navegação em modo anônimo.
- [ ] Todos os PRs revisados e mesclados na main.
- [ ] Entregar link no AVA no prazo do Marco 3.

Projeto acadêmico não oficial. Pokémon e suas ilustrações pertencem aos respectivos titulares.
