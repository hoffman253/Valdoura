# Valdoura 29.6.0

Arquivo ativo em a/jogo.3005c32e78.js. A partida continua no formato anterior. As novas informações sociais são opcionais.

## Caderno, mapa e menus

- A abertura, a interface de viagem, as conversas e a ficha do personagem usam verde profundo e dourado. O inventário mostra a capacidade de comida e de carga. Vestir mantém a prova de equipamento no personagem em 3D.
- Tarefas separa compromissos em curso, reputação local e histórico. Ver ficha abre o morador. O mapa mostra o Diário e permite localizar o povoado pelo compromisso. As dez últimas promessas cumpridas ou reparadas ficam em E.feitas31.
- Conhecidos reúne retratos, ofícios, níveis de amizade e filtros por lugar e favoritos. Uma promessa ou convite mantém a ficha acessível mesmo antes do primeiro nível de amizade. Posses separa rendimento diário das terras, resultado das oficinas no último dia e acumulado das caravanas.
- As três gravuras próprias são recursos WebP locais incluídos no cache offline. A pintura e a geografia do mapa continuam as mesmas.

## Palavra dada e vida na taverna

- Até três promessas de trabalho para o dia seguinte. Ajudar leva uma hora. Dá para avisar antes, pedir desculpas depois, reparar a falta ou recusar. As escolhas alteram vínculos e podem mudar a reputação local. Um favor entregue de graça pode render um convite para o dia seguinte. O cônjuge pode comentar os compromissos.
- Ao ouvir uma conversa especial perto de uma mesa, toque em Entrar na conversa. Com uma dupla disponível, também dá para participar pelo balcão. São seis cenas, três escolhas em cada uma e a opção de sair. Uma resolução por povoado e dia. Moradores podem comentar o desfecho nos dias seguintes.
- As fichas E.con guardam pal30, mesa30, pausa30, lem30 e eco30 quando necessários. E.rodas32 guarda a última história por local. Nenhuma dessas chaves exige migração. As rotinas ficam no pacote ativo, com as funções acoes30, frente31, contatos31, conversa3 e abreMesa32.

## Verificação

Testes locais em Chromium com toque e WebGL. Abertura com e sem rede após o cache inicial, troca de abas, calendário, comida, filtros, promessa salva, reencontro, falta e reparação, convite, entrada na conversa por dois caminhos e resolução dos seis casos. Falta medir no Safari do aparelho físico.

# Valdoura 29.5.0

Otimização sobre a versão 29.4.1. Arquivo ativo em a/jogo.7d8c945fcc.js. Sem mudança de partida, distâncias, níveis gráficos, animações, mapas, texturas ou densidade de vegetação.

- Terreno e estradas. As consultas de costa e de serras usam células de 512 unidades nas coordenadas locais. A margem das serras cobre o deslocamento máximo do ruído. Consultas de estrada descartam trechos fora do alcance antes da distância exata. O relevo reaproveita o clima no mesmo ponto, os pesos das encostas por bloco, os índices por tamanho de malha e a memória temporária das alturas.
- Capim. A geometria indexada conserva a ordem dos triângulos e os limites de desenho, com 111 posições únicas no lugar de 195 entradas. A seleção de manchas completas é reutilizada na mesma posição até mow, que invalida o resultado. Capim, seixos e sombras de multidões enviam só a parte usada dos buffers nas atualizações.
- Personagens. weldG, normais, degrausG e acabamento294 evitam vetores temporários e cópias por vértice. O segundo uso de um penteado já reserva memória para seus fios. Os modelos perto e longe mantêm o mesmo conteúdo.
- Interface e WebGL. place classifica apenas as etiquetas candidatas. A abertura pede o script durante o carregamento dos dados e escreve o progresso só quando muda. O desenho usa a cor já acompanhada pelo WebGLState para restaurar o canal alfa e consulta logs de shaders em caso de erro de ligação.
- Verificação local em Chromium e WebGL. A comparação cobre malhas de terreno, oito companheiros, editor, tropas e deslocamento sobre o capim. Os tempos das rotinas em laboratório não medem FPS no aparelho.

# Valdoura 29.4.1

Correção no figurino do Silvio em a/jogo.761b027063.js. O bardo usava "finas" nas pernas, mas o jogo não contém uma peça p_finas_m. Passa a usar "sapatos", com calças e calçado. O restante da roupa e a partida são preservados.

# Valdoura 29.4.0

Alterações sobre a versão 29.3.0 em a/jogo.fe8944c14a.js, index.html, sw.js e README.md. O formato das partidas e os números dos penteados continuam iguais.

- Em figure, o ajuste de proporções dos adultos é aplicado antes de forma. Ombros, braços, peito masculino e quadril feminino acompanham as roupas. Foram mantidos os portes, as variações individuais, as proporções infantis e as animações.
- acabamento294 trata bochechas, sobrancelhas, nariz, queixo e posição do bigode. Gente.vesteG e Gente.previa compartilham o acabamento entre personagem, editor e NPCs. Tropel.faz também passa por ele antes de construir os níveis de detalhe das tropas.
- Cabelos femininos nos estilos 3 (ondas soltas), 4 (trança lateral), 8 (rabo de cavalo) e 12 (coque trançado). Detalhes de mechas no estilo masculino 4. Os fios adicionais usam a cor escolhida. Capacetes, chapéus, capas e xales mantêm os cortes de cabelo anteriores para reduzir sobreposições.
- cabelos294 guarda a geometria adicional por corte e nível de detalhe. Multidões usam uma versão leve, sem fios individuais. Os detalhes mais finos ficam para a visualização em alta qualidade.
- Verificação em Chromium com WebGL. Modelos do editor, NPCs próximos e distantes e os três níveis de detalhe das tropas. Falta medir desempenho no iPhone físico.

# Valdoura 29.3.0

Atualização sobre a 29.2.0 em a/jogo.761b027063.js, index.html, sw.js e README.md. Sem alterações nos dados de partida ou nos arquivos de textura.

- oficiosCampo procura áreas livres perto das vias. Em acampamentos cheios, canto2 pode usar uma parte dos lugares de tendas comuns. postoDeMarcha29 monta toldo de campanha com mesa, pergaminho e peças, suportes de lanças e escudos, varais e depósitos. São elementos visuais. A distribuição depende do espaço. O piso de chao5 foi preservado.
- Em fogueiras, abrigos das colunas em marcha recebem lenha, barril e saco.
- Em mesh, áreas próximas com encostas íngremes passam de 20 m para 5 m entre vértices. talheSerra29 escava a superfície conforme declive e altitude, atenuando perto das estradas, da água e das bordas. ground interpola as mesmas diagonais para caminhar. A malha distante permanece simplificada. A altura máxima anterior é o limite superior.
- Testes locais em Chromium com WebGL por software. Comparação de imagens com câmera fixa e 43.200 amostras em três trechos de serra, com diferença inferior a 0,00002 m entre malha e chão calculado. Conferir fluidez em iPhone físico e transições de distância ao cavalgar.

# Valdoura 29.2.0

Atualização cumulativa sobre a 29.1.2. A 29.1.3 foi um ponto de controle local. O arquivo final a/jogo.7aa2719f9a.js inclui também as mudanças descritas abaixo para a 29.1.3. O HTML, o cache em sw.js e o README apontam para a versão final. O pacote de dados e as texturas permanecem iguais.

## Terreno, exército e ringue

- Em bruto e picosNovos, as montanhas recebem ruído fractal de cristas em quatro escalas com distorção de domínio. A altura adicional é atenuada até zerar nas proximidades de estradas e cidades. O material rochoso usa camadas inclinadas com variações de tom. A malha de base continua com células de 20 m.
- Em chao5, os caminhos do acampamento militar ficaram mais estreitos e misturam a textura de terra já disponível em duas escalas. O piso acompanha o relevo com mais subdivisões. Não há novos downloads de texturas.
- Em roda13 e anda9, as paradas noturnas procuram clareiras longe do leito da estrada. A formação usa agrupamentos com ângulos, distâncias e posturas variados. Em fogueiras, alguns grupos recebem abrigo. Se a busca falhar totalmente, não se cria fogueira e a coluna fica em posição de marcha. A marcha diurna foi preservada.
- Em campos, a posição do treino do quartel respeita o ringue nas cinco cidades com conflito detectado. Em Carvalhal, Kesmar e Porto de Seda há busca adicional por espaço para o treino.

## Conferência da versão final

- Chromium local com Playwright. O menu abriu online e após recarga sem rede. Cache com 27 recursos. A prévia do relevo usa a malha do jogo com câmera e iluminação de teste.
- Os 15 ringues continuaram disponíveis. As cinco sobreposições de áreas foram eliminadas na amostra e a quantidade de campos por cidade foi preservada. Não simulei todas as lutas.
- Em 12 trechos com 44 soldados por coluna, todos receberam posição e as fogueiras ficaram a mais de 10 m do eixo viário. Verifiquei o material do piso em uma cena de teste e a função de altura em 24.875 amostras. O acréscimo não afetou as amostras de controle próximas às vias ou cidades.
- Pendências de validação no iPhone real incluem desempenho com tropas, eventuais interseções em terreno íngreme, transição completa dos interiores e inspeção de penteados em movimento. Os scripts originais de teste não estavam no repositório.

# Valdoura 29.1.3

Base pública 41a30ea5de8b04cd33fb3950e5113d12ae161399. O repositório contém a versão empacotada. Transfira as mudanças para os módulos originais antes de gerar outra versão pelo projeto do Claude.

## Arquivos

- a/jogo.8688f206f3.js substitui a/jogo.c8a9e04c88.js. Em figure e weldG, o recorte usa 64 setores da cobertura e rejeita triângulos de cabelo que cruzam o limite. Para portar, procure HIDE e corteDoCabelo em people.js.
- No mesmo JS, PRESAS em layout.js gira ou desloca as casas 216, 269 e 325 de Almazir, 205 e 240 de Jadin e 251 de Lumiar. Não troca modelos nem IDs.
- Em porta, escadaJade registra os vãos elevados da capela, templo, guilda e pavilhão. soleiraJade e subidaJade tratam o modo automático e a elevação ao passar pelo vão. Nesses quatro casos o gatilho a pé funciona mesmo com a opção manual padrão. Mantidas as restrições de acesso e a taverna.
- origemBando usa da ou do em cinco textos relacionados à disputa com o rival. Nomes próprios de chefes permanecem com de.
- index.html atualiza a versão e o script. O CSS final posiciona #vedado, #penumbra e #fuga abaixo do cabeçalho, com margens seguras. O aviso Muralha é emitido por #vedado.
- sw.js altera a lista de recursos e o nome do cache. README.md indica a versão.

## Testes locais

Chromium com Playwright. Abertura online e recarga offline até o menu, com 27 itens no cache. Provas instrumentadas sobre as funções do pacote publicado.

- Havia vértices acima do limite em 338 de 414 combinações com filtro. Depois, zero. A soma de verificação das posições e a contagem de índices sem chapéu coincidiram nos 21 casos. Falta a inspeção visual de todos os ângulos.
- Aviso e nome medidos em 844×390, 667×375, 390×844, 320×568 e 932×430. Sem interseção.
- Busca em grade de 12 cm com solid, raio de 30 cm, partindo a 52 cm da porta. Sem percurso até a rua nos seis casos originais dentro do orçamento de busca. Depois, percursos de 9,84, 11,76 e 24,72 m em Almazir, 9,36 e 25,56 m em Jadin e 20,88 m em Lumiar. A malha padrão mantém acesso às 892 casas nas três cidades. O teste não equivale a percorrer todas manualmente.
- Em Jadin, simulei movimento a pé com o interior marcado como carregado e confirmei abertura e início da entrada nos quatro tipos. Exercitei a animação de saída isolada. Falta validar o ciclo completo com o interior carregado no aparelho.
- Conferi todas as 182 combinações geradas de lugar e alcunha. Exemplo corrigido “bando da Toca da Coruja”.

Os testes originais do PDF não estavam no GitHub. Não testei em iPhone físico. Não alterei PLACES, o esquema das partidas ou a porta da taverna.
