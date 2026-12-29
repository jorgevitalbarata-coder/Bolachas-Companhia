# Bolachas & Companhia

Site da loja. HTML, CSS e JavaScript simples, sem instalação nem compilação.

## Ver no computador

Abre o `index.html` no browser.

## Mudar os dados da loja

Tudo está em `config.js`: WhatsApp, email, telefone, morada, horário, nomes das bolachas, preços e o mínimo de cada qualidade por encomenda. O que ficar vazio não aparece no site.

O botão "Enviar mensagem" mostra o WhatsApp e o email que estiverem preenchidos. Pelo menos um tem de existir.

Cada bolacha usa duas imagens: `assets/<id>.svg` (a que entra na lata) e `assets/<cena>.svg` (a grande). Para juntar uma nova, acrescenta-a em `config.js` e põe as duas imagens em `assets`.

## Fotografias

Põe a fotografia em `assets` e escreve o nome do ficheiro em `foto`, na bolacha certa do `config.js`. Enquanto estiver vazio, aparece o desenho.

## Ligar ao computador

```
git clone https://github.com/jorgevitalbarata-coder/Bolachas-Companhia.git
cd Bolachas-Companhia
```

Para receber alterações: `git pull`. Para enviar as tuas:

```
git add .
git commit -m "O que mudou"
git push
```

## Pôr online

No GitHub: Settings, Pages, Deploy from a branch, `main`, `/ (root)`, Save.

Fontes: Young Serif e Alegreya Sans (SIL Open Font License).
