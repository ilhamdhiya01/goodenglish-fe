#!/bin/zsh
# ipipa.sh <set> : sepuluh part, lima sekaligus
S=__KERJA__; s=$1
printf '%s\n' l1 a1 u1 l2 a2 u2 l3 a3 u3 l4 | xargs -P 5 -I{} zsh -c "$S/iuji.sh $s {} > $S/hasil/iuji-$s-{}.txt 2>&1"
for b in l1 l2 l3 l4 a1 a2 a3 u1 u2 u3; do echo "#### $b"; grep -hE "^benar|SALAH|PUTARAN|LULUS|SISA|GAGAL|EDITOR|^==|STRUKTUR" $S/hasil/iuji-$s-$b.txt | cut -c1-500; done; echo PIPA $s SELESAI
