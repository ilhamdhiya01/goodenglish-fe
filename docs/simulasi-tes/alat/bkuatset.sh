#!/bin/zsh
# bkuatset.sh <set> <unit..> : tiga sekaligus
S=__KERJA__; s=$1; shift
printf '%s\n' $@ | xargs -P 3 -I{} zsh -c "$S/bkuat.sh $s {} > $S/hasil/bkuat-$s-{}.txt 2>&1"
for b in $@; do echo "#### $b"; grep -hE "^benar|SALAH|PERKUAT|EDITOR|LULUS|SISA|GAGAL|STRUKTUR|TEBAK" $S/hasil/bkuat-$s-$b.txt | cut -c1-400; done; echo KUAT $s SELESAI
