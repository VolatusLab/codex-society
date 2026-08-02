#!/usr/bin/env bash
#
# Verifica que todo link relativo da documentação aponta para um arquivo existente.
#
# Links externos (http, https, mailto) e âncoras internas (#secao) são ignorados:
# a verificação cobre apenas o que está sob controle deste repositório.
#
# Uso:  .github/scripts/verificar-links.sh
# Saída: 0 se todos os alvos existem, 1 caso contrário.

set -euo pipefail

raiz="$(git rev-parse --show-toplevel)"
cd "$raiz"

falhas=0
verificados=0

# Remove blocos de código cercados e trechos de código inline.
#
# Exemplos dentro de código não são navegação: o modelo de ADR contém
# "[NNNN](...)" como marcador de preenchimento, que não deve ser resolvido.
remover_codigo() {
  awk '/^[[:space:]]*```/ { dentro = !dentro; next } !dentro' "$1" \
    | sed -E 's/`[^`]*`//g'
}

# Extrai o alvo de links Markdown "](alvo)" e de atributos HTML src="alvo".
extrair_alvos() {
  local arquivo="$1"
  remover_codigo "$arquivo" | {
    grep -oE '\]\([^)]+\)' | sed -E 's/^\]\(//; s/\)$//' || true
  }
  remover_codigo "$arquivo" | {
    grep -oE 'src="[^"]+"' | sed -E 's/^src="//; s/"$//' || true
  }
}

while IFS= read -r arquivo; do
  diretorio="$(dirname "$arquivo")"

  while IFS= read -r alvo; do
    [ -n "$alvo" ] || continue

    # Ignora links externos e âncoras da própria página.
    case "$alvo" in
      http://*|https://*|mailto:*|'#'*) continue ;;
    esac

    # Remove âncora e query string do caminho.
    caminho="${alvo%%#*}"
    caminho="${caminho%%\?*}"
    [ -n "$caminho" ] || continue

    verificados=$((verificados + 1))

    if [ ! -e "$diretorio/$caminho" ]; then
      echo "ERRO: $arquivo -> $alvo (alvo inexistente)"
      falhas=$((falhas + 1))
    fi
  done < <(extrair_alvos "$arquivo")
done < <(git ls-files '*.md')

echo "---"
echo "Links relativos verificados: $verificados"

if [ "$falhas" -gt 0 ]; then
  echo "Links quebrados: $falhas"
  exit 1
fi

echo "Nenhum link quebrado."
