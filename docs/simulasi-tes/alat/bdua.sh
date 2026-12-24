#!/bin/zsh
# bdua.sh : Set 2 dan 3 berjalan bersama, lalu diperkuat
S=__KERJA__
for s in ibt-2 ibt-3; do ( $S/bpipa.sh $s > $S/hasil/bpipa-$s.txt 2>&1; $S/bkuatset.sh $s d1 r1 ds rs dm rm > $S/hasil/bkuatset-$s.txt 2>&1 ) & done; wait
cat $S/hasil/bpipa-ibt-[23].txt $S/hasil/bkuatset-ibt-[23].txt
