#!/bin/bash
# Checks whether the Resend DNS records for levionstudio.com have propagated.
# Add the domain at resend.com/domains first, copy its records into your DNS
# provider, then run: ./check-dns.sh
D=levionstudio.com
ok=0

check() {
  local label="$1" type="$2" host="$3" expect="$4"
  local got
  got=$(dig +short "$type" "$host" @8.8.8.8 | tr -d '"' | tr -d '\n')
  if [ -z "$got" ]; then
    printf "  ✗ %-24s not found yet\n" "$label"
  elif [[ "$got" == *"$expect"* ]]; then
    printf "  ✓ %-24s ok\n" "$label"; ok=$((ok+1))
  else
    printf "  ✗ %-24s got: %s\n" "$label" "${got:0:60}"
  fi
}

echo "Resend DNS check for $D"
check "TXT resend._domainkey" TXT   "resend._domainkey.$D" "p="
# Resend's sending records live on send.<domain>: an MX + SPF TXT, or CNAMEs on newer accounts.
if [ -n "$(dig +short CNAME "send.$D" @8.8.8.8)" ]; then
  check "CNAME send"            CNAME "send.$D"  "rmta.net"
  total=2
else
  check "MX send"               MX    "send.$D"  "amazonses.com"
  check "TXT send (SPF)"        TXT   "send.$D"  "include:amazonses.com"
  total=3
fi

echo
if [ "$ok" -eq "$total" ]; then
  echo "All $total records live → click Verify DNS Records at resend.com/domains"
else
  echo "$ok/$total live. DNS can take 15-60 min. Re-run this later."
fi
