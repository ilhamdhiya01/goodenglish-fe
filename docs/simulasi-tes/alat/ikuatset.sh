#!/bin/zsh
# ikuatset.sh <set> <putaran> [unit..]
S=__KERJA__; s=$1; p=$2; shift 2; [ $# = 0 ] && set -- a1 a3 u2 u3 l4 a2 u1 l1 l2 l3
printf '%s\n' $@ | xargs -P 5 -I{} $S/ikuat1.sh $s {} $p
for b in $@; do echo "#### $b"; grep -hE "TEBAK|PERKUAT|SALAH|STRUKTUR|TOLAK|EDITOR|LULUS|SISA|GAGAL|PUTARAN" $S/hasil/ikuat-$s-$b-$p.txt | cut -c1-400; done; echo KUAT $s SELESAI
