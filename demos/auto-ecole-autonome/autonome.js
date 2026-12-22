"use strict";
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const price = n => n.toLocaleString("fr-FR") + " €";
const gearbox = ["Manuelle", "Automatique"];
const offers = [
  [
    [1350, [[300,"À l’inscription"],[525,"Au code"],[525,"Pour la conduite (tranche de 10 h)"]]],
    [1070, [[300,"À l’inscription"],[385,"Au code"],[385,"À la première heure"]]]
  ],
  [
    [1200, [[600,"À l’inscription, 10 h"],[600,"Les 10 leçons suivantes"]]],
    [900, [[450,"À l’inscription, 6 h"],[450,"Les 7 leçons suivantes"]]]
  ],
  [
    [1600, [[300,"À l’inscription"],[1300,"Solde à répartir, échéances à confirmer avec l’école"]]],
    [1300, [[300,"À l’inscription"],[400,"Au code"],[400,"À la septième heure"],[100,"Premier rendez-vous pédagogique"],[100,"Second rendez-vous pédagogique"]]]
  ]
];
const cities = ["Villefranche-sur-Saône", "Belleville-en-Beaujolais"];
const intro = [
  "À Villefranche-sur-Saône, prenez le volant à 450 m de la gare. Pour le code, à vous de choisir entre la salle et les cours en ligne.",
  "Conduisez à Belleville-en-Beaujolais et préparez le code en ligne ou en salle à Villefranche. Les préinscriptions sont ouvertes."
];
const address = [
  "248 rue de la République, 69400 Villefranche-sur-Saône. Parking privé à l’agence, à 450 m de la gare.",
  "Les leçons de conduite ont lieu à Belleville. Pour le code, choisissez les cours en ligne ou en salle à Villefranche. Contactez l’école pour convenir du lieu de rendez-vous."
];
const modes = $$(".modes button");
let mode = 0, gear = 0, place = 0, hours = 0;
const row = (label, amount) => '<div class="row"><span>'+label+'</span><strong>'+price(amount)+'</strong></div>';
function renderPrices() {
  modes.forEach((b,i) => b.setAttribute("aria-pressed",i === mode));
  $("#quotes").innerHTML = offers[mode].map(([base,steps],i) =>
    '<article><h3>'+gearbox[i]+'</h3><div class="price">'+price(base)+' <small>TTC</small></div>' +
    '<p>'+(i ? 13 : 20)+' leçons · '+(mode === 2 ? 'Code inclus et 2 rendez-vous pédagogiques' : '1 examen de conduite')+'</p>'+
    '<details><summary>Paiement en plusieurs fois</summary>'+steps.map(([amount,when])=>row(when,amount)).join("")+'</details>'+
    '<a class="pick" data-gear="'+i+'" href="#budget">Choisir la boîte '+gearbox[i].toLowerCase()+'</a></article>'
  ).join("");
  $("#delta").textContent = "Écart entre les forfaits : "+price(offers[mode][0][0]-offers[mode][1][0])+" pour 7 leçons de différence. Les heures supplémentaires sont à prévoir selon l’évaluation.";
  renderBudget();
}
function renderBudget() {
  const title = gearbox[gear]+" · "+modes[mode].textContent;
  const base = offers[mode][gear][0];
  const total = base + hours*55;
  $("#chosen").textContent = title;
  $("#estimate").innerHTML = row("Forfait TTC",base)+row("Heures en plus ("+hours+" h)",hours*55)+row("Budget estimé",total);
  $("#less").disabled = hours === 0;
  $("#more").disabled = hours === 30;
  $("#hours").textContent = hours+" h";
  $("#exclusion").textContent = mode === 1 ? "Simulation indicative sur la base du forfait sans code." : "Prévoyez aussi 30 € pour le passage de l’examen du code, en dehors de ce calcul.";
  $("#recap").textContent = cities[place]+" · "+title+" · "+price(total)+" estimés"+(hours ? " dont "+hours+" h en plus" : "")+".";
  $$(".pick").forEach((a,i)=>a.classList.toggle("active",i===gear));
}
function updateChecks() {
  $("#progress").textContent = $$("#items input:checked").length+" sur "+$$("#items input").length;
}
function renderChecks() {
  const identity = $("#items input")?.checked;
  const items = ["Pièce d’identité", ...(mode === 1 ? ["Attestation d’inscription au permis (ANTS)", "Résultat du code"] : ["Justificatif de domicile","Si hébergé, attestation et pièce d’identité de l’hébergeant"])];
  $("#items").innerHTML = items.map(s=>'<label><input type="checkbox">'+s+'</label>').join("");
  $("#items input").checked = !!identity;
  updateChecks();
}
function selectCity(i) {
  place = i;
  $$("[data-place]").forEach(b=>b.setAttribute("aria-pressed", +b.dataset.place === place));
  $("#local").textContent = intro[i];
  $("#address").innerHTML = '<h3>'+cities[i]+'</h3><p>'+address[i]+'</p>';
  renderBudget();
}
$$("[data-place]").forEach(b=>b.onclick=()=>selectCity(+b.dataset.place));
modes.forEach((b,i)=>b.onclick=()=>{
  if(i===mode) return;
  const changeDocs = mode===1 || i===1;
  mode=i;
  renderPrices();
  if(changeDocs) renderChecks();
});
$("#quotes").onclick = e=>{
  const link = e.target.closest(".pick");
  if(link) { gear=+link.dataset.gear; renderBudget(); }
};
$("#more").onclick = ()=>{hours=Math.min(30,hours+1);renderBudget();};
$("#less").onclick = ()=>{hours=Math.max(0,hours-1);renderBudget();};
$("#items").onchange = updateChecks;
$("#print").onclick = ()=>window.print();
const pitch = $("dialog");
function showPitch(){
  if(location.hash==="#proposition") {
    if(!pitch.open) pitch.showModal();
    pitch.scrollTop=0;
  } else if(pitch.open) pitch.close();
}
$("#close").onclick = ()=>pitch.close();
pitch.onclose = ()=>{
  if(location.hash==="#proposition") history.replaceState(null,"",location.pathname+location.search);
};
pitch.onclick = e=>{if(e.target===pitch) pitch.close();};
addEventListener("hashchange",showPitch);
renderPrices();
renderChecks();
selectCity(0);
showPitch();
