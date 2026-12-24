#!/bin/zsh
# ikuat1.sh <set> <unit> <putaran>
S=__KERJA__; f=$S/hasil/ikuat-$1-$2-$3.txt
$S/ikuat.sh $1 $2 $3 > $f 2>&1; grep -q '^TOLAK' $f && $S/ibaiki.sh $1 $2 $1-$2-k$3-editor >> $f 2>&1; true
