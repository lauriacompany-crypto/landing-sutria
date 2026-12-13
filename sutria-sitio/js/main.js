// Configuración de contacto (editar solo acá)
var CONFIG = { whatsapp: "5492244407393", email: "Lauriacompany@gmail.com" };
var GENERAL = "Hola, quisiera consultar por una página web para mi negocio.";
var MSG = { "DueFlow (acceso anticipado)": "Hola, quiero solicitar el acceso anticipado a DueFlow.", "OrderLink (quiero enterarme)": "Hola, quiero enterarme cuando salga OrderLink." };
document.documentElement.classList.add("js");
function waLink(t){ return "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(t); }
function svcText(s){ return s ? (MSG[s] || "Hola, quisiera recibir información sobre: " + s + ".") : GENERAL; }
var y = document.getElementById("y"); if (y) y.textContent = new Date().getFullYear();
var btn = document.querySelector(".menu"), nav = document.getElementById("nav");
if (btn && nav) {
  btn.addEventListener("click", function(){ var o = nav.classList.toggle("open"); btn.setAttribute("aria-expanded", o); btn.textContent = o ? "Cerrar" : "Menú"; });
  nav.addEventListener("click", function(e){ if (e.target.tagName === "A") { nav.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); btn.textContent = "Menú"; } });
}
document.querySelectorAll("[data-open]").forEach(function(b){ b.addEventListener("click", function(){ var d = document.getElementById(b.getAttribute("data-open")); if (d) { if (d.showModal) d.showModal(); else d.setAttribute("open", ""); } }); });
document.querySelectorAll("dialog").forEach(function(d){
  d.addEventListener("click", function(e){ if (e.target === d || e.target.hasAttribute("data-close")) d.close ? d.close() : d.removeAttribute("open"); });
});
var rv = document.querySelectorAll(".rv");
if ("IntersectionObserver" in window) {
  var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { threshold: .1 });
  rv.forEach(function(el){ io.observe(el); });
} else { rv.forEach(function(el){ el.classList.add("in"); }); }
var br = document.querySelectorAll(".browser");
if ("IntersectionObserver" in window) {
  var io2 = new IntersectionObserver(function(es){ es.forEach(function(e){ e.target.classList.toggle("live", e.isIntersecting); }); }, { threshold: .5 });
  br.forEach(function(b){ io2.observe(b); });
}
br.forEach(function(b){ b.addEventListener("click", function(){ b.classList.toggle("paused"); }); });
var fl = document.getElementById("wa-float"), f = document.getElementById("f"), msg = document.getElementById("msg");
if (f) {
  var sel = f.elements.s;
  sel.addEventListener("change", function(){ if (fl) fl.href = waLink(svcText(sel.value)); });
  f.addEventListener("submit", function(e){
    e.preventDefault();
    var n = f.elements.n.value.trim(), d = f.elements.d.value.trim();
    if (!n) { msg.textContent = "Escriba su nombre para continuar."; return; }
    window.open(waLink(svcText(sel.value) + "\nNombre: " + n + (d ? "\nMensaje: " + d : "")), "_blank", "noopener");
    msg.textContent = "Abriendo WhatsApp con su mensaje listo para enviar.";
  });
}
