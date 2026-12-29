/* round 10: one capsule a day is three packs a month, two a day is six */
document.querySelectorAll('.r6m-kurs').forEach(k=>{const B=[...k.querySelectorAll('.r10-m b')],f=()=>{const t=k.dataset.n==='2';B.forEach(b=>{b.textContent=t||!b.dataset.a?b.dataset.c+'-'+b.dataset.e:b.dataset.a+'-'+b.dataset.z})};new MutationObserver(f).observe(k,{attributes:true,attributeFilter:['data-n']});f()});
