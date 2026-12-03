try {
 const p=localStorage.getItem('ex-theme')||'light';
 document.documentElement.dataset.theme=['black','gray','light'].includes(p)?p:(matchMedia('(prefers-color-scheme:dark)').matches?'black':'light');
} catch {}
