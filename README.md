<div align="center"><img src="assets/logo.svg" alt="Copado" width="520"><h1>Copado ◈</h1><p><strong>Todo campeonato merece uma grande história.</strong><br>Crie o torneio, lance os placares e acompanhe a disputa até o último apito.</p><img src="https://img.shields.io/badge/versão-0.1.0-a085c4?style=for-the-badge" alt="Versão 0.1.0"> <img src="https://img.shields.io/badge/formatos-3-e8b888?style=for-the-badge" alt="Três formatos"> <img src="https://img.shields.io/badge/dados-no%20navegador-7ebda4?style=for-the-badge" alt="Dados locais"></div>

![Prévia ilustrativa do painel inicial Copado](assets/dashboard.svg)

**Copado** é um simulador de campeonatos com um motor de regras em JavaScript e uma interface que funciona no navegador. Nesta primeira versão, você cadastra de 2 a 32 equipes, escolhe o formato, registra os resultados e exporta uma imagem PNG da situação atual.

## Três caminhos para a taça

| Formato | O que o motor gera | Como evolui |
| --- | --- | --- |
| **Pontos corridos** | Uma partida por par de equipes, organizada por rodadas; folga quando o número de equipes é ímpar. | A classificação é recalculada após cada placar. |
| **Fase de grupos** | Equipes distribuídas de forma alternada entre 2 a 8 grupos, com calendário dentro de cada grupo. | Cada grupo mantém classificação independente. |
| **Mata-mata** | Chave na potência de 2 seguinte, com folgas automáticas na primeira fase. | Vencedores avançam quando o placar é registrado; empates exigem escolher o vencedor nos pênaltis. |

![Prévia ilustrativa da tabela de pontos corridos](assets/league.svg)

![Prévia ilustrativa do chaveamento mata-mata](assets/bracket.svg)

### Veja o fluxo

![GIF ilustrativo da criação de torneio e seleção de formato](assets/create.gif)

![GIF ilustrativo de atualização de placares e chaveamento](assets/results.gif)

## Critérios de classificação

Vitória vale **3 pontos**, empate **1** e derrota **0**. Quando há empate na pontuação, a ordem é: **vitórias → saldo de gols → gols pró → nome da equipe**. A comparação pelo nome mantém a classificação determinística. Confronto direto, fair play e regulamentos personalizados ficam para uma próxima etapa.

No mata-mata, o vencedor sai do placar. Em caso de igualdade, selecione no formulário qual equipe venceu nos pênaltis. A chave seguinte só libera as partidas quando seus participantes estão definidos. Se um resultado anterior mudar, os placares dependentes são limpos para evitar um campeão inconsistente.

## Execute o projeto

Requer um navegador moderno e Python 3 para o servidor local. Não há dependências de produção nem instalação de pacotes.

```bash
git clone https://github.com/allyxzs/copado.git
cd copado
python -m http.server 4173
```

Abra `http://localhost:4173` no navegador. O uso de um servidor local é necessário porque o app carrega módulos JavaScript. Em sistemas onde o comando é `python3`, use `python3 -m http.server 4173`.

### Um campeonato em cinco passos

1. Clique em **Criar campeonato** e informe o nome.
2. Escolha **Pontos corridos**, **Fase de grupos** ou **Mata-mata**.
3. Digite uma equipe por linha e, se escolher grupos, defina quantos serão.
4. Lance os dois placares de cada jogo e salve. Em empate eliminatório, escolha o vencedor nos pênaltis.
5. Use **Exportar PNG** para baixar a tabela ou o resumo da chave.

## Estrutura

```text
engine.js          geração de jogos, desempates e avanço de chave
app.js             interface, formulários, persistência e PNG
index.html         estrutura da aplicação
styles.css         visual responsivo
tests/engine.test.js verificações das regras principais
assets/            logo e demonstrações visuais
```

Para verificar as regras localmente, execute `npm test` com Node.js 20 ou superior. O comando usa apenas o test runner integrado do Node.

## Dados, exportação e próximos passos

Os campeonatos são salvos em `localStorage` no navegador usado; limpar os dados do site apaga os torneios. A exportação PNG gera uma imagem do resumo atual, mas **não é um backup editável**. Planejado para futuras versões: importação/exportação JSON, ida e volta, classificação de grupos para uma fase eliminatória, regras configuráveis e compartilhamento entre dispositivos.

<div align="center"><sub>Copado · organize a disputa, celebre a história 🏆</sub></div>

<sub>As prévias e GIFs apresentam dados fictícios para ilustrar a interface.</sub>
