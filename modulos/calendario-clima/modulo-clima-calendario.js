/**
 * modulo-clima-calendario.js
 * 1) Renderiza el calendario diario estilo "hoja que se arranca".
 * 2) Consulta el clima según la ubicación del usuario (Geolocation API),
 *    con respaldo automático a Tepehuacán de Guerrero / Sierra Alta si no hay permiso.
 */
(function () {
  // --- CALENDARIO TIPO HOJA QUE SE ARRANCA ---
  const elDiaSemana = document.getElementById("cal-dia-semana");
  const elDiaNum = document.getElementById("cal-dia-num");
  const elMesAnio = document.getElementById("cal-mes-anio");

  const ahora = new Date();
  if (elDiaSemana) {
    const semana = ahora.toLocaleDateString("es-MX", { weekday: "long" });
    elDiaSemana.textContent = semana.charAt(0).toUpperCase() + semana.slice(1);
  }
  if (elDiaNum) {
    elDiaNum.textContent = String(ahora.getDate()).padStart(2, "0");
  }
  if (elMesAnio) {
    const mes = ahora.toLocaleDateString("es-MX", { month: "long", year: "numeric" });
    elMesAnio.textContent = mes.charAt(0).toUpperCase() + mes.slice(1);
  }

  // --- CLIMA POR UBICACIÓN DEL USUARIO (OPEN-METEO, SIN CLAVE API) ---
  const elTemp = document.getElementById("clima-temp");
  const elDesc = document.getElementById("clima-desc");
  const elLugar = document.getElementById("clima-lugar");
  if (!elTemp && !elDesc && !elLugar) return;

  const CACHE_KEY = "iconnical_clima_cache_v1";
  const FALLBACK_COORDS = {
    lat: 21.0167,
    lon: -98.8333,
    etiqueta: "Sierra Alta (referencia)"
  };

  function interpretarCodigoWMO(code) {
    if (code === 0) return "Despejado";
    if (code >= 1 && code <= 3) return "Parcialmente nublado";
    if (code === 45 || code === 48) return "Neblina";
    if (code >= 51 && code <= 67) return "Llovizna / Lluvia";
    if (code >= 71 && code <= 77) return "Nieve / Agua-nieve";
    if (code >= 80 && code <= 82) return "Chubascos";
    if (code >= 95) return "Tormenta eléctrica";
    return "Clima variable";
  }

  function pintarClima(temp, code, lugar, origen) {
    if (elTemp) elTemp.textContent = Math.round(temp) + "°C";
    if (elDesc) elDesc.textContent = interpretarCodigoWMO(code);
    if (elLugar) elLugar.textContent = lugar + (origen ? " · " + origen : "");
  }

  // Mostrar caché previa si existe
  try {
    const prev = JSON.parse(localStorage.getItem(CACHE_KEY) || "null");
    if (prev && typeof prev.temp === "number") {
      pintarClima(prev.temp, prev.code, prev.lugar || FALLBACK_COORDS.etiqueta, "último corte");
    }
  } catch (_) {}

  function consultarOpenMeteo(lat, lon, etiquetaLugar) {
    const url =
      "https://api.open-meteo.com/v1/forecast?latitude=" +
      encodeURIComponent(lat) +
      "&longitude=" +
      encodeURIComponent(lon) +
      "&current=temperature_2m,weather_code&timezone=auto";

    fetch(url)
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(function (data) {
        const current = data && data.current;
        if (!current || typeof current.temperature_2m !== "number") return;
        const temp = current.temperature_2m;
        const code = current.weather_code;
        pintarClima(temp, code, etiquetaLugar, "en vivo");
        try {
          localStorage.setItem(
            CACHE_KEY,
            JSON.stringify({ temp: temp, code: code, lugar: etiquetaLugar, ts: Date.now() })
          );
        } catch (_) {}
      })
      .catch(function () {
        if (elDesc && elDesc.textContent.indexOf("--") !== -1) {
          elDesc.textContent = "Sin conexión";
        }
      });
  }

  if ("geolocation" in navigator) {
    navigator.geolocation.getCurrentPosition(
      function (pos) {
        consultarOpenMeteo(
          pos.coords.latitude.toFixed(4),
          pos.coords.longitude.toFixed(4),
          "Tu ubicación"
        );
      },
      function () {
        // Si el usuario niega permiso o falla el GPS, usa Sierra Alta
        consultarOpenMeteo(FALLBACK_COORDS.lat, FALLBACK_COORDS.lon, FALLBACK_COORDS.etiqueta);
      },
      { timeout: 6000, maximumAge: 600000 }
    );
  } else {
    consultarOpenMeteo(FALLBACK_COORDS.lat, FALLBACK_COORDS.lon, FALLBACK_COORDS.etiqueta);
  }
})();
