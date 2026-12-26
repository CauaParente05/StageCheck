# StageCheck

Uma ferramenta web local para revisar mudanças no Git e criar commits pelo navegador no Windows. **Em desenvolvimento.** A versão atual abre uma página de status em `localhost`. A revisão de arquivos e a criação de commits fazem parte das próximas etapas.

[![Windows CI][ci-badge]][ci]
[![Licença MIT][mit-badge]](LICENSE)

Você prepara dois trechos de um arquivo, confere o diff e volta ao terminal para preparar mais um. O nome do arquivo continua igual, mas o conteúdo do próximo commit mudou. O StageCheck foi pensado para detectar essa diferença e pedir que você confira a nova seleção antes de confirmar.

## Executar no Windows

Use o [Git for Windows][git] e o [Node.js 24][node]. No PowerShell, clone o repositório e inicie o serviço.

```powershell
git clone https://github.com/CauaParente05/StageCheck.git
cd StageCheck
npm.cmd start
```

Abra [localhost:3000](http://localhost:3000/) e confira a mensagem “Serviço local ativo.” O servidor escuta apenas em `127.0.0.1` e roda sem dependências de execução. Para encerrar, pressione Ctrl+C no terminal.

## Tecnologias

[![JavaScript][js-badge]][js]
[![Node.js 24][node-badge]][node]
[![npm][npm-badge]][npm]
[![Git for Windows][git-badge]][git]
[![HTML5][html-badge]][html]
[![Biome][biome-badge]][biome]
[![TypeScript][ts-badge]][ts]
[![node:test][test-badge]][node-test]
[![GitHub Actions][actions-badge]][ci]

O servidor usa `node:http` e entrega HTML na mesma origem. O Biome verifica o lint e a formatação. O TypeScript confere os tipos do JavaScript com JSDoc em modo estrito. O Git for Windows é o pré-requisito para a integração planejada com repositórios locais.

## Testes e verificações

Instale as ferramentas de desenvolvimento pelo lockfile e rode os mesmos checks do CI.

```powershell
npm.cmd ci --ignore-scripts --no-audit --no-fund
npm.cmd run check
```

Os [testes de integração](tests/server.test.js) sobem um servidor em porta dinâmica e conferem a escuta local, a página inicial e a resposta 404. O [workflow do GitHub Actions](.github/workflows/windows.yml) roda os checks no Windows com Node.js 24 em pushes e pull requests.

## Arquitetura e próximos passos

O [serviço HTTP](src/server.js) é a base para uma interface que vai chamar o Git instalado na máquina. O Git continuará a manter os arquivos preparados e o histórico.

Antes de habilitar o botão de commit, os testes com repositórios descartáveis no Windows precisam mostrar que a aplicação detecta mudanças no índice, preserva o que outro processo preparou e respeita os hooks configurados. Se um hook alterar o conteúdo do commit, o fluxo deve pedir uma nova revisão antes de publicá-lo.

O teste de aceite será criar um commit pelo navegador e conferir no Git quais trechos entraram no histórico e quais ficaram no diretório de trabalho.

## Licença

[MIT](LICENSE) © 2026 Caua Parente

[ci]: https://github.com/CauaParente05/StageCheck/actions/workflows/windows.yml
[ci-badge]: https://github.com/CauaParente05/StageCheck/actions/workflows/windows.yml/badge.svg?branch=main
[mit-badge]: https://img.shields.io/badge/licen%C3%A7a-MIT-2f855a
[js]: https://developer.mozilla.org/pt-BR/docs/Web/JavaScript
[js-badge]: https://img.shields.io/badge/JavaScript-323330?logo=javascript
[node]: https://nodejs.org/
[node-badge]: https://img.shields.io/badge/Node.js-24-236b3b?logo=nodedotjs&logoColor=white
[npm]: https://docs.npmjs.com/
[npm-badge]: https://img.shields.io/badge/npm-CB3837?logo=npm&logoColor=white
[git]: https://gitforwindows.org/
[git-badge]: https://img.shields.io/badge/Git_for_Windows-bb3b23?logo=git&logoColor=white
[html]: https://developer.mozilla.org/pt-BR/docs/Web/HTML
[html-badge]: https://img.shields.io/badge/HTML5-b2401e?logo=html5&logoColor=white
[biome]: https://biomejs.dev/
[biome-badge]: https://img.shields.io/badge/Biome-lint_%26_format-255e94?logo=biome&logoColor=white
[ts]: https://www.typescriptlang.org/
[ts-badge]: https://img.shields.io/badge/TypeScript-checkJs-3178c6?logo=typescript&logoColor=white
[node-test]: https://nodejs.org/api/test.html
[test-badge]: https://img.shields.io/badge/node%3Atest-integra%C3%A7%C3%A3o-236b3b?logo=nodedotjs&logoColor=white
[actions-badge]: https://img.shields.io/badge/GitHub_Actions-Windows-1f5dbf?logo=githubactions&logoColor=white
