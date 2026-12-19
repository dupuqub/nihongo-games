# Relatório para a Astra — Poketo / Mado (2026-12-19)

Joe pediu este relatório no repositório para você olhar e corrigir as coisas.
Nas palavras dele, o problema não é o que o Hal Max está fazendo; você precisa
corrigir essas coisas. Arquivos companheiros: `PESQUISA-APRENDIZADO.md`
(pesquisa de evidências de aprendizado) e `CHATLOG-2026-12-19.md` (resumo
cronológico reconstruído da conversa do dia, não transcrição literal).

**Ordem vigente do Joe: deixar os botões como estão, não mexer mais nisso.**
"Deixa assim, não mexe mais nisso." Nada de código/arte/botões foi alterado
para escrever este relatório.

## 1. O que não foi feito (relatório integral)

Pedido do Joe: listar tudo que não foi feito. Sem defesa, sem crédito parcial.

### Arte / handheld
- O analógico não foi feito separado como peça própria de verdade; é recorte/sprite sobre a imagem, com efeito de inclinação. Não é um analógico construído.
- Os botões ABCD: recortes da imagem com efeito de pressão. Joe disse que estão ok, mas esquisitos, e mandou deixar assim, não mexer mais.
- A primeira versão entregue era CSS/SVG vetorial, nada a ver com o mockup. Foi reportada como entregue sem comparação visual. Erro de método.
- A segunda versão manteve a arte picturebook dentro de uma casca CSS. Também reportada como entregue. Joe: "horrível".
- Só na terceira versão o mockup virou skin com cutout de tela, como Joe explicou.
- Os cartões de seleção de mascote ainda mostram os desenhos SVG antigos dos buddies.
- O quarto é recorte estático do mockup, com HUD (Lv.1, data, hora) queimado na imagem. Não é cena viva.
- Não existe walking. Joe confirmou que não precisa existir ainda: sala estática, bonequinho na tela. Não é pendência, é o desenho atual.
- Não existe exploração de ambiente, cenas de tamanhos por propósito, mapa de nós, mundo sem nomes. Só documentado.
- Editor de aparência (cor do aparelho, cor dos botões, skins de analógico/ABCD): não feito.
- L/R para girar o ambiente: não feito.
- Arte pixel dos objetos/palavras: não feita; palavras novas usam emoji.
- Verificação no celular físico do Joe: nunca feita por mim; o veredito visual foi dele, e foi negativo duas vezes.

### Mado / aprendizado
- Ritmo adaptativo (velocidade + precisão): não feito.
- Desbloqueio lateral (treinador de kana como nova brincadeira): não feito.
- Kanji a partir de palavras vividas: não feito.
- Chatbot determinístico / grafo de cenas JSON / diretor: só desenho, nada construído.
- Sistema de conceitos inseríveis (JSON com estágio/taxa): não feito.
- Métricas além do básico: painel nenhum, como combinado.
- Revisão adversarial: agente travou 25+ minutos sem responder, foi cancelado no prazo do Joe; tabela de achados nunca chegou. Correções foram commitadas, revisão formalmente incompleta.
- ユ resolvido com メニュー e regra do Joe (kana dentro da palavra). Hiragana 46/46, katakana 46/46.

### Processo
- Agente em background travou sem superfície de status; feedback enviado à equipe Muse com aprovação do Joe.
- Hashes local/remoto divergem a cada push via conector (conteúdo igual); reconciliação manual antes de cada push.
- Idioma: Joe fala português, Hal Max responde inglês. Sem lock; falhei repetidamente por espelhar o português dele. Registrado não é executado.
- Nome: ポケット (Poketo) no aparelho. 遅咲き (osozaki, late blooming) documentado, não impresso. Leitura errada foi falada na chamada e corrigida.
- Joe mandou deixar os botões como estão e não mexer mais nisso. Nada será mexido sem ordem nova.

## 2. Intenções / desenho (o que o projeto é)

- **O handheld Poketo é o aplicativo inteiro.** As ferramentas (kana, kanji,
  kanji-draw/Kanji Writer, Mado) são cartuchos/joguinhos dentro do aparelho.
  Mado é um joguinho dele, o último na introdução. Antes disso, Mado era a
  porta de entrada; a inversão final é: o aparelho é o app.
- **Nome: ポケット (Poketo)**, em katakana, logo/nome do app, deitado ou de
  pé. 遅咲き (osozaki, "late blooming") é o conceito/nome candidato
  documentado, não impresso por enquanto.
- **Arte: bitmap apenas.** Mockup aprovado é a arte; a casca é uma skin com
  cutout transparente de tela, conteúdo vivo atrás aparecendo pelo recorte,
  botões/analógico como camadas por cima para efeito de pressão/movimento.
  Nada de arte SVG/CSS desenhada. **Não regenerar arte que já existe** —
  "você já tem a arte... só aproveita". Vertical e horizontal, pixel art
  anos 90 no mundo, cartões de kana nítidos em alta definição.
- **Mascote:** cerimônia de escolha marca que uma escolha está sendo feita
  agora; **não é prisão/lock** — trocável no menu. Ator é a pessoa pictograma
  verde neutra (placa de banheiro, sem gênero/idade; outras pessoas outras
  cores, o que ensina cor). Não é o Hal Max.
- **Kana dentro das palavras:** nenhum kana precisa abrir uma palavra para ser
  aprendido; ele vive dentro da palavra (みかん = mi-ka-n) e o cartão acende
  no lugar. Currículo invisível: ordem controlada de introdução, contraste de
  confundíveis, recuperação ativa; temas misturados para evitar interferência
  semântica. Cobertura completa hiragana/katakana a partir de vocabulário
  desenhável; conceitos difíceis encenados (ごめん curvando, を agido,
  saudações como ritual no horário real da janela).
- **Chatbot determinístico, não IA:** princípio econômico e segurança —
  crianças não expostas ao que uma IA pode expor em caso de defeito; defeito
  de chatbot é contido/regulável. Diretor determinístico + grafo de cenas
  JSON, sem texto livre para crianças. Futuro: camada de texto livre contida
  sobre esse núcleo, respondendo dentro do vocabulário/mundo conhecido, nunca
  solta; nada construído agora deve bloquear essa camada, nada dela é
  construído agora.
- **Cenas como nós de mapa viajável:** cenas levam a cenas; ficar numa cena e
  ela se adapta ao aprender/esquecer (memória de dias atrás); crescimento =
  adicionar um nó. Mundo nasce sem nomes; nomes chegam pelo encontro/cartões.
  Cenas dimensionadas pelo propósito, reguláveis, mutáveis, administráveis;
  não precisa ser a casa primeiro. Sala estática por enquanto; walking não
  existe ainda e não precisa existir ainda.
- **Desbloqueios laterais por domínio:** cartões iniciais → treinador de kana
  ("nova brincadeira: símbolos de kana") → kanji das palavras já vividas no
  Mado. Progresso compartilhado nos dois sentidos. Ferramentas de auxílio
  (cartões de sílabas, voz, cena) sempre presentes, nunca somem.
- **Ritmo adaptativo:** velocidade como sinal (rápido+preciso sobe caixa,
  hesitação/erro o mundo desacelera sem punição), crédito por transferência,
  teto que sobe para quem vai rápido. Sem streak/leaderboard; mascote nunca
  triste por ausência.
- **Opções são aprendizado:** editor de aparência no menu (cor do aparelho,
  cor dos botões, skins) — escolher cor ensina cor. Opções fazem parte de
  tudo.
- **Processo:** fatias pequenas mastigáveis, testadas, documentadas no
  AGENTS.md para outros agentes; verificação por screenshot comparando com o
  mockup é obrigatória antes de reportar entrega; prazos de silêncio para
  agentes (se travar >10 min, reportar bloqueio em vez de esperar invisível);
  revisão adversarial em dois estágios (usuário agressivo, usuário malicioso
  como usuário, não hacker); licença PolyForm Noncommercial; arte gerada por
  IA (vários modelos), curada; crédito Open-Meteo CC BY onde o clima aparece.
- **Idioma:** Joe fala português; Hal Max responde sempre em inglês, voz e
  texto, salvo ordem explícita contrária.

## 3. Pesquisa

`PESQUISA-APRENDIZADO.md` contém a pesquisa completa de evidências (memória/
espaçamento/recuperação sustentam o desenho; streak/leaderboard sem suporte
para aprendizado; kana-por-palavras plausível mas extrapolado; eficácia
Duolingo/Babbel majoritariamente financiada pelas empresas, sem controle).
