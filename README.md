# WeLib Auto

Extensão para Chrome, Vivaldi, Edge, Brave e Opera que baixa automaticamente o
arquivo do livro assim que o leitor do WeLib abre.

- Sem clique extra, sem passar pelo botão de download
- O captcha do site, quando aparece, continua sendo resolvido por você
- Formatos: PDF, EPUB, MOBI, DJVU, AZW3, FB2
- Não envia nada para servidores externos

## Como funciona

A página do livro no WeLib é protegida por um desafio hCaptcha. Depois que você
resolve o desafio, o leitor é aberto e busca o arquivo real em um CDN. A extensão
não tenta adivinhar a URL: ela escuta as requisições de rede que o próprio leitor
faz, filtra as que terminam em extensão de livro e entrega essa URL ao gerenciador
de downloads do navegador.

## Instalação

1. Baixe este repositório (`Code` → `Download ZIP`) e extraia numa pasta fixa.
2. Abra `chrome://extensions` (ou `vivaldi://extensions`, `edge://extensions`).
3. Ative o **Modo do desenvolvedor**.
4. Clique em **Carregar sem compactação** e selecione a pasta extraída.

A extensão não está na Chrome Web Store: é preciso mantê-la carregada localmente.

## Uso

1. Abra a página do livro no WeLib.
2. Clique em ler e resolva o captcha, se aparecer.
3. O download começa sozinho quando o leitor carrega o arquivo.
4. Os arquivos vão para `Downloads/WeLib/`.

O site aplica uma espera de cerca de 80 segundos entre leituras. A extensão usa a
mesma janela para não baixar o mesmo arquivo duas vezes seguidas.

## Limitações

- Só funciona em navegadores baseados em Chromium.
- Se o CDN mudar de domínio, os `host_permissions` do `manifest.json` precisam ser
  atualizados.
- Se o arquivo baixado vier com extensão `.bin`, o nome original não estava na URL.
- Depende do fluxo atual do site; mudanças grandes no WeLib podem quebrar a captura.

## Problemas comuns

| Sintoma | Causa provável |
| --- | --- |
| Nada acontece ao abrir o leitor | Extensão desativada no popup, ou captcha não resolvido |
| Arquivo `.html` em vez do livro | Requisição capturada antes do token; aguarde o leitor carregar |
| "Já baixado" repetido | Nome de arquivo já está no histórico; use *Limpar histórico* |
| Download bloqueado pelo navegador | Permita downloads automáticos para `welib.gl` |

## Estrutura

```
manifest.json   configuração e permissões
background.js   captura de rede, deduplicação e downloads
content.js      varredura do DOM e avisos na tela
popup.*         liga/desliga, recentes e busca manual
icons/          ícones da extensão (16, 48 e 128 px)
```

## Licença

MIT — veja [LICENSE](LICENSE). O WeLib e os livros baixados pertencem aos seus respectivos detentores.
