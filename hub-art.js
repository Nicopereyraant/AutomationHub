const $ = id => document.getElementById(id);
const paths = {
  sheet:'M3 4h18v16H3zM3 10h18M3 15h18M10 10v10',
  mail:'M2 5h20v14H2zM2 6l10 7L22 6',
  book:'M12 6Q7 2 2 5V20Q7 17 12 21Q17 17 22 20V5Q17 2 12 6V21',
  routes:'M5 7a2 2 0 1 0 0-4 2 2 0 1 0 0 4M5 7v10m0 4a2 2 0 1 0 0-4 2 2 0 1 0 0 4M5 16c0-6 13 0 13-9m0 0a2 2 0 1 0 0-4 2 2 0 1 0 0 4',
  terminal:'m4 5 7 7-7 7m9 0h8',external:'M6 18 18 6M7 6h11v11',list:'M4 6h16M4 12h16M4 18h16',
  code:'m7 7-5 5 5 5m10-10 5 5-5 5M14 3l-4 18',reset:'M3 4v6h6M3 10a9 9 0 1 1 1 7',
  expand:'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',run:'M6 4v16l13-8Z',stop:'M5 5h14v14H5z',
  trash:'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7',
  left:'M21 12H3l7-7M3 12l7 7',right:'M3 12h18l-7-7m7 7-7 7',x:'m5 5 14 14M5 19 19 5',
  down:'m6 9 6 6 6-6',check:'m5 12 5 5 9-10',clock:'M12 3a9 9 0 1 0 .01 0M12 7v5l3 2',
  bulb:'M9 17c0-5-4-4-4-9a7 7 0 0 1 14 0c0 5-4 4-4 9ZM10 21h4',
  target:'M12 2a10 10 0 1 0 .01 0M12 6a6 6 0 1 0 .01 0M12 11a1 1 0 1 0 .01 0',
  bolt:'M14 2 4 14h7l-1 8 10-12h-7Z',chart:'M4 20V10m7 10V4m7 16v-7',
  box:'m12 2 10 5v10l-10 5-10-5V7Zm0 20V12L2 7m10 5 10-5',
  video:'M3 5h18v14H3zM10 9v6l5-3Z',flag:'M5 22V3q4-2 8 0t7 0v11q-3 2-7 0t-8 0'
};
function icon(name,size=18) {
  return '<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="'+(['run','stop'].includes(name)?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[name]+'"/></svg>';
}
document.querySelectorAll('[data-i]').forEach(el=>el.outerHTML=icon(el.dataset.i));

const escapeHTML = s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const prose=s=>escapeHTML(s).replace(/`([^`]+)`/g,'<code>$1</code>');
const pad=n=>String(n).padStart(2,'0');
