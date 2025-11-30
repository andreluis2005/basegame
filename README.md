# Base Gems — Jogo Demo (JavaScript)

Projeto demo: jogo simples que demonstra integração com a rede **Base** (Coinbase) no browser.

Funcionalidades:
- Conectar carteira (MetaMask / wallet compatível).
- Solicitar troca para a rede Base (chainId 8453).
- Jogo simples: role o dado; tirar 5 ou 6 ganha 1 "Base Gem" (apenas virtual).

## Rodando localmente

1. Baixe e extraia `base-game.zip`.
2. Abra um terminal na pasta `base-game`.
3. Inicie um servidor HTTP (recomendado):

```bash
python -m http.server 3000
# ou, se usar Node.js:
# npx serve . # se tiver o pacote 'serve' instalado
```

4. Abra `http://localhost:3000` no navegador.

## Publicar no GitHub

1. Crie um repositório no GitHub.
2. No terminal:
```bash
git init
git add .
git commit -m "Base Gems demo"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/SEU_REPO.git
git push -u origin main
```

## Observações de segurança
- Não inclua chaves privadas no código.
- O app só faz leitura de carteira e solicita troca de rede; ele **não** envia transações nem retira fundos.

