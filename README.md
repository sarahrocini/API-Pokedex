## API POKEDEX

## 1. Requisitos Funcionais (RF)

**RF01:** O sistema deverá consultar o endpoint de tipos da PokéAPI para identificar os Pokémon de cada elemento.

**RF02:** O sistema deverá apresentar no mínimo seis cartas Pokémon em cada página elemental.

**RF03:** O sistema deverá carregar os dados dos Pokémon dinamicamente, sem necessidade de cadastro manual dos personagens no HTML.

**RF04:** Cada carta deverá apresentar o nome do Pokémon em letras maiúsculas e seu número de identificação.

**RF05:** Cada carta deverá exibir a ilustração oficial do Pokémon.

**RF06:** Cada carta deverá apresentar os tipos associados ao personagem por meio de badges.

**RF07:** Cada carta deverá apresentar altura em metros e peso em quilogramas.

**RF08:** Cada carta deverá apresentar os pontos de vida (HP) em formato numérico e visual.

**RF09:** O sistema deverá disponibilizar uma barra de navegação que permita acessar todas as seis páginas.

**RF10:** O sistema deverá apresentar uma página inicial com informações sobre o projeto e a PokéAPI.

**RF11:** O sistema deverá apresentar uma página da equipe com seis integrantes, fotografias, nomes, funções, atribuições e links do GitHub.

**RF12:** O sistema deverá apresentar um indicador visual durante o carregamento das cartas.

**RF13:** O sistema deverá apresentar mensagens de erro quando ocorrerem falhas de conexão ou respostas HTTP inválidas.

**RF14:** O sistema deverá disponibilizar uma opção para tentar novamente o carregamento após uma falha.

**RF15:** O menu de navegação deverá ser adaptado para dispositivos móveis.

## 2. Requisitos Não Funcionais (RNF)

**RNF01:** A listagem deverá apresentar três colunas em desktops, duas em tablets e uma em smartphones.

**RNF02:** O portal deverá utilizar HTML5 semântico, com elementos como header, nav, main, section, article e footer.

**RNF03:** O código deverá ser organizado em arquivos separados para HTML, CSS e JavaScript.

**RNF04:** A interface deverá possuir identidade visual consistente entre todas as páginas.

**RNF05:** A aplicação deverá utilizar requisições assíncronas para evitar bloqueios durante o carregamento dos dados.

**RNF06:** O sistema deverá apresentar mensagens compreensíveis para o usuário em situações de falha.

**RNF07:** Os nomes dos Pokémon deverão ser formatados para melhorar a legibilidade.

**RNF08:** As imagens deverão possuir textos alternativos para acessibilidade.

**RNF09:** Os arquivos deverão utilizar caminhos relativos para garantir funcionamento dentro da estrutura do projeto.

## 3  . Regras de Negócio (RN)

**RN01:** A altura retornada pela PokéAPI deverá ser dividida por 10 para apresentação em metros.

**RN02:** O peso retornado pela PokéAPI deverá ser dividido por 10 para apresentação em quilogramas.

**RN03:** Cada página elemental deverá apresentar somente Pokémon pertencentes ao tipo consultado.

**RN04:** A quantidade inicial de personagens renderizados em cada coleção deverá ser limitada a seis por meio de slice(0, 6).

**RN05:** As requisições individuais dos Pokémon selecionados deverão ser realizadas com Promise.all.

**RN06:** Os nomes dos personagens deverão ser formatados para apresentação, substituindo hífens por espaços e aplicando capitalização.

**RN07:** O HP apresentado na carta deverá corresponder ao atributo base_stat do status hp retornado pela API.

**RN08:** A imagem prioritária deverá ser a encontrada em sprites.other.official-artwork.front_default. Caso não esteja disponível, deverá ser utilizada uma imagem alternativa.

**RN09:** A navegação entre as páginas deverá utilizar caminhos válidos e relativos à localização de cada arquivo.

