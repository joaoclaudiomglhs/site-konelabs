#!/bin/bash
# Baixa as capas de projetos e graficos do site atual da Konelabs.
# Rodar no Terminal do Mac, dentro da pasta deste arquivo:  bash baixar-imagens.sh
set -e
DEST="$(cd "$(dirname "$0")" && pwd)"
mkdir -p "$DEST/capas" "$DEST/graficos" "$DEST/videos"
B="https://framerusercontent.com/images"
curl -sSL "$B/PCoIg5c0SgLeagTrgDHyKuc1yM.png?width=2400&height=1800" -o "$DEST/capas/aranet-play.png"
curl -sSL "$B/0qN04xNVAPTBnVYrp49kUGq0O8.png?width=2400&height=1800" -o "$DEST/capas/grupo-santa.png"
curl -sSL "$B/7QhDVzsr94rEDU1T18qJxEQ54.png?width=2400&height=1800"  -o "$DEST/capas/abramar.png"
curl -sSL "$B/lITTagcrHi7Mtwr9jBBb9lJOZA.png?width=2400&height=1800" -o "$DEST/capas/invisual.png"
curl -sSL "$B/kwVruGcqgBJGSpi0H58wAtaVo.png?width=2400&height=1800"  -o "$DEST/capas/brasimpex.png"
curl -sSL "$B/EiNg30ulb1mEd3wRz0kq5gZUtY.png?width=2400&height=1800" -o "$DEST/capas/autoinsp.png"
curl -sSL "https://framerusercontent.com/assets/luUCFOrGUkRs1rxdEr8L8ISfKFE.mp4" -o "$DEST/videos/abramar.mp4"
curl -sSL "$B/geMndDGfLwNF45ojZb6FpMKQKo.png" -o "$DEST/graficos/og-image.png"
curl -sSL "$B/KlYFCLAqRco5FlTLCVkFm2nJnsw.png" -o "$DEST/graficos/selo-from-brazil.png"
curl -sSL "$B/uTTp9bMEhkSKpj8V95x5U9uZSk.png" -o "$DEST/graficos/selo-to-the-world.png"
echo "Pronto. Arquivos em $DEST"
