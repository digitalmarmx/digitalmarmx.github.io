// Barra inferior de demo + avisos
(function(){
  const s=document.currentScript,home=s.dataset.home||"../", txt=s.dataset.cta||"Hola DigitalMar, vi el demo y quiero algo así para mi negocio";
  const bar=document.createElement("div"); bar.className="dm-bar";
  bar.innerHTML='<a class="back" href="'+home+'"><svg viewBox="0 0 120 120" aria-hidden="true"><path d="M8 100V60a28 28 0 0 1 56 0v40H44V60a8 8 0 0 0-16 0v40z" fill="#8b3dff"/><path d="M56 100V60a28 28 0 0 1 56 0v40H92V60a8 8 0 0 0-16 0v40z" fill="#e040fb" fill-opacity=".9"/><path d="M100 6l3.5 9.5L113 19l-9.5 3.5L100 32l-3.5-9.5L87 19l9.5-3.5z" fill="#ffb8f3"/></svg><span>Demo de DigitalMar<small>← Volver a servicios</small></span></a><a class="cta" data-wa="'+txt.replace(/"/g,"&quot;")+'">Quiero uno así</a>';
  document.body.appendChild(bar);
  const bk=document.createElement("a"); bk.className="dm-back"; bk.href=home; bk.setAttribute("aria-label","Regresar a DigitalMar");
  bk.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>Regresar';
  document.body.appendChild(bk);
  const t=document.createElement("div"); t.className="dm-toast"; t.setAttribute("role","status"); document.body.appendChild(t);
  let h; window.toast=function(m){ t.textContent=m; t.classList.add("on"); clearTimeout(h); h=setTimeout(()=>t.classList.remove("on"),2600); };
})();
