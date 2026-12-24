#!/bin/zsh
# bpipa.sh <set> [unit..] : enam file, tiga sekaligus
S=__KERJA__; s=$1; shift; [ $# = 0 ] && set -- d1 r1 ds rs dm rm
printf '%s\n' $@ | xargs -P 3 -I{} zsh -c "$S/buji.sh $s {} > $S/hasil/buji-$s-{}.txt 2>&1"
for b in $@; do echo "#### $b"; grep -hE "^benar|SALAH|PUTARAN|LULUS|SISA|GAGAL|EDITOR|^==|STRUKTUR|TEBAK" $S/hasil/buji-$s-$b.txt | cut -c1-400; done; echo PIPA $s SELESAI
