# PokéCards TCG

## Requisitos funcionais (RF)

| Código | Requisito |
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
| RNF01 | O grid de cartas deve ter três colunas no desktop, duas em tablets e uma em smartphones. |
| RNF02 | Utilizar HTML5 semântico, com header, nav, main, section, article e footer quando aplicável. |
| RNF03 | Separar os estilos em global.css, cards.css e temas.css e manter a integração centralizada em api.js. |
| RNF04 | Fazer as seis consultas de detalhes simultaneamente com Promise.all e async/await. |
| RNF05 | Garantir navegação por caminhos relativos, sem links internos quebrados, e consistência do menu e rodapé. |
| RNF06 | Utilizar textos alternativos em imagens informativas, contraste legível e indicação textual dos estados de carregamento e erro. |

## Regras de negócio (RN)

| Código | Regra |
| RN01 | Dividir a altura em decímetros e o peso em hectogramas por 10, exibindo metros e quilogramas com uma casa decimal. |
| RN02 | Exibir os nomes dos Pokémon e seus tipos em letras maiúsculas, com o ID precedido de #. |
| RN03 | Associar Fogo a fire, Água a water, Terra a ground e Planta a grass; selecionar os seis primeiros resultados de cada tipo. |
| RN04 | Priorizar a ilustração oficial de sprites.other['official-artwork'].front_default; se indisponível, utilizar o sprite padrão ou o logo como imagem substituta. |
| RN05 | A barra de HP deve representar o valor base de HP retornado pela API, utilizando escala de 0 a 255; não representa HP de uma partida. |
| RN06 | A página da equipe deve apresentar cinco ou seis integrantes reais. |
