<div align="center">

<img src="icons/icon128.png" width="96" alt="Ícone do WeLib Auto">

# WeLib Auto

**Clique em LER no WeLib. Quando o tempo de espera terminar, o livro é baixado sozinho.**

![Chromium](https://img.shields.io/badge/navegador-Chromium-5b4bd6)
![Manifest V3](https://img.shields.io/badge/manifest-V3-1d8f5f)
![Licença MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-3d4250)

**Português** · [English](README.en.md)

</div>

## Como usar

| 1. Clique em **LER** | 2. Aguarde | 3. Pronto |
| :---: | :---: | :---: |
| Abra a página do livro no WeLib e clique em **LER**. | Deixe a aba aberta até a contagem do site terminar. Se aparecer um captcha, resolva-o. | O leitor abre e o download começa sozinho. |

O livro fica na pasta **`WeLib`**, dentro da pasta de downloads do seu navegador.

> [!TIP]
> Você não precisa procurar um botão de download nem abrir a extensão. Basta clicar em **LER** e esperar.

## Instalação

Leva poucos minutos e só precisa ser feita uma vez.

1. No topo desta página, clique em **Code** → **Download ZIP**.
2. Extraia o ZIP numa pasta que você não vá apagar. O navegador usa os arquivos dela.
3. Abra a página de extensões do seu navegador:

   | Navegador | Endereço |
   | --- | --- |
   | Chrome | `chrome://extensions` |
   | Edge | `edge://extensions` |
   | Brave | `brave://extensions` |
   | Opera | `opera://extensions` |
   | Vivaldi | `vivaldi://extensions` |

4. Ative o **Modo do desenvolvedor**.
5. Clique em **Carregar sem compactação** e escolha a pasta que contém o arquivo `manifest.json`.

O WeLib Auto aparece na lista e já vem ativado. Se uma página do WeLib já estava aberta, recarregue-a.

## Conheça o painel

<img src="docs/popup.png" width="300" align="right" alt="Painel da extensão, com o botão liga/desliga, a busca manual e a lista de livros recentes">

Clique no ícone da extensão, na barra do navegador, para abrir o painel. Se ele não aparecer, procure no botão de extensões (a peça de quebra-cabeça).

- **Botão no topo:** liga e desliga os downloads automáticos.
- **Procurar arquivo nesta aba:** procura de novo, se o download não começou.
- **Recentes:** mostra os últimos 10 livros.
- **Limpar histórico:** permite baixar de novo um livro que você já baixou.

<br clear="both">

## Algo não funcionou?

| O que aconteceu | O que fazer |
| --- | --- |
| Cliquei em **LER** e nada foi baixado | Espere a contagem terminar e o livro abrir. Confira se o painel mostra **Ativo** e se há um captcha para resolver. |
| O livro abriu, mas não baixou | Abra o painel e clique em **Procurar arquivo nesta aba**. |
| Apareceu **Já baixado** | O livro está no histórico: procure na pasta `WeLib`. Para baixar de novo, clique em **Limpar histórico**, espere cerca de 80 segundos e abra o livro outra vez. |
| Apareceu **Aguarde a leitura anterior terminar** | Espere cerca de 80 segundos e tente de novo. |
| O navegador bloqueou o download | Permita downloads automáticos para `welib.gl` nas configurações do site. |
| A extensão sumiu ou deu erro | A pasta extraída foi movida ou apagada. Repita a instalação. |

## Perguntas frequentes

**Quais formatos funcionam?**<br>
PDF, EPUB, MOBI, DJVU, AZW3 e FB2.

**Ela resolve o captcha ou pula a espera?**<br>
Não. O captcha e o tempo de espera continuam sendo os do site. A extensão só cuida do download.

**Meus dados são enviados para algum lugar?**<br>
Não. O histórico fica guardado apenas no seu navegador.

**Ela pode baixar mais de um arquivo?**<br>
Sim. Se uma página do WeLib tiver links diretos para arquivos de livro, eles também são baixados. Desligue a extensão no painel quando não quiser isso.

**Funciona no Firefox ou no Safari?**<br>
Não, só em navegadores baseados em Chromium.

<details>
<summary><b>Para desenvolvedores: como funciona por dentro</b></summary>

<br>

Quando o leitor abre, ele busca o arquivo do livro num CDN. A extensão observa essas requisições e os links da página, reconhece as que terminam em uma extensão de livro e entrega o endereço ao gerenciador de downloads do navegador.

```
manifest.json   configuração e permissões
background.js   captura de rede, controle de repetidos e downloads
content.js      busca na página e avisos na tela
popup.*         painel: liga/desliga, recentes e busca manual
icons/          ícones da extensão
docs/           imagens deste README
```

- Se o CDN mudar de domínio, atualize os endereços no `manifest.json` e no `background.js`.
- Mudanças grandes no WeLib podem fazer a captura parar de funcionar.

</details>

## Uso responsável

Este projeto não hospeda livros e não tem vínculo com o WeLib. Baixe apenas obras em domínio público, com licença livre ou que você tenha o direito de acessar, conforme as leis do seu país.

## Licença

O código está sob a licença [MIT](LICENSE). Os livros pertencem aos seus respectivos detentores.
