// Penjelasan kata level Advanced (CEFR C1). Gaya sama dengan notes-v2-<level>.js; indeks kata → id
// ada di adv.js supaya kartu langsung tahu ada penjelasan. File ini dimuat belakangan (loadLevelNotes).
export default function load(window){
var R=window.VOCAB_NOTES_RAW=window.VOCAB_NOTES_RAW||{N:{},M:{}}; var N=R.N, M=R.M;
function add(words, note){ var id='v2:'+words[0].toLowerCase(); N[id]=note; words.forEach(function(w){ M[w.toLowerCase()]=id; }); }
}
