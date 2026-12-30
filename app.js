(function(){
  var form, via = "whatsapp";
  var C = window.NEXO || {};
  var wa = "https://wa.me/" + C.whatsapp;
  function $(id){return document.getElementById(id);}
  // Contacto
  $("c-wa").href = wa + "?text=" + encodeURIComponent("Hola Nexo Estudio, me gustaría información sobre sus servicios.");
  $("c-wa-t").textContent = C.whatsappVisible;
  $("c-mail").href = "mailto:" + C.correo;
  $("c-mail-t").textContent = C.correo;
  $("c-ig").href = C.instagram; $("c-ig-t").textContent = C.instagramUsuario;
  $("c-fb").href = C.facebook;
  $("c-zona").textContent = C.zona; $("c-horario").textContent = C.horario;
  $("wa-float").href = $("c-wa").href;
  // Menú móvil
  var btn = document.querySelector(".menu-btn"), links = document.querySelector(".links");
  btn.addEventListener("click", function(){var o = links.classList.toggle("open"); btn.setAttribute("aria-expanded", o);});
  links.addEventListener("click", function(e){ if(e.target.tagName === "A"){links.classList.remove("open"); btn.setAttribute("aria-expanded", false);} });
  form = document.getElementById("quote");
  // Botones "Lo quiero" preseleccionan el paquete
  document.querySelectorAll("[data-pk]").forEach(function(b){ b.addEventListener("click", function(){
    var sel = $("paquete"); for(var i=0;i<sel.options.length;i++){ if(sel.options[i].text.indexOf(b.dataset.pk)===0){ sel.selectedIndex=i; } }
    var map = {"Paquete Exprés":"Foto y video","Web Express":"Página web","Web Pro":"Página web"};
    var cb = form.querySelector('input[value="'+map[b.dataset.pk]+'"]'); if(cb) cb.checked = true;
  }); });
  // Cotizador
  form.querySelectorAll("button[type=submit]").forEach(function(b){ b.addEventListener("click", function(){ via = b.dataset.via; }); });
  form.addEventListener("submit", function(e){
    e.preventDefault();
    var f = new FormData(form), serv = f.getAll("servicio");
    var nombre = (f.get("nombre")||"").trim(), negocio = (f.get("negocio")||"").trim();
    if(!nombre || !negocio || !serv.length){ $("err").textContent = "Escribe tu nombre, tu negocio y elige al menos un servicio."; return; }
    $("err").textContent = "";
    var l = ["Hola Nexo Estudio, quiero cotizar un proyecto.", "",
      "Nombre: " + nombre, "Negocio: " + negocio];
    if(f.get("giro")) l.push("Giro: " + f.get("giro"));
    if(f.get("telefono")) l.push("Teléfono: " + f.get("telefono"));
    l.push("Servicios: " + serv.join(", "));
    if(f.get("paquete")) l.push("Paquete: " + f.get("paquete"));
    if(f.get("mantenimiento")) l.push("Le interesa el mantenimiento mensual");
    if(f.get("tiempo")) l.push("Tiempo: " + f.get("tiempo"));
    if((f.get("mensaje")||"").trim()) l.push("", "Detalles: " + f.get("mensaje").trim());
    var txt = l.join("\n");
    if(via === "correo"){
      location.href = "mailto:" + C.correo + "?subject=" + encodeURIComponent("Cotización · " + negocio) + "&body=" + encodeURIComponent(txt);
    } else {
      window.open(wa + "?text=" + encodeURIComponent(txt), "_blank");
    }
  });
})();
