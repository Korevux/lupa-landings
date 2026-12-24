/* El personaje. Emociones: saluda, sospecha, hallazgo, susto, confundido, orgulloso.
   Para otra guía con otro personaje, cambia solo este dibujo y deja los mismos nombres. */
window.PERSONAJE = `
<svg viewBox="0 -70 420 560" stroke="#171a21" stroke-width="7" stroke-linejoin="round" stroke-linecap="round">
  <g class="p-cuerpo">
    <path d="M150 446h54v34h-72q0-28 18-34zM222 446h54q18 6 18 34h-72z" fill="#5b6b7a"/>
    <path d="M124 380c0-40 40-60 89-60s89 20 89 60v68q-30 12-58-4l-31-70-31 70q-28 16-58 4z" fill="#c98b4b"/>
    <path d="M168 326l45 40 45-40-20-8h-50z" fill="#fff"/><path d="M202 364h22l8 50-19 18-19-18z" fill="#e4572e"/>
    <circle class="p-mano-i" cx="108" cy="396" r="28" fill="#c9d6df"/><circle class="p-mano-d" cx="318" cy="396" r="28" fill="#c9d6df"/>
  </g>
  <g class="p-cabeza">
    <rect x="40" y="170" width="40" height="76" rx="18" fill="#5b6b7a"/><rect x="346" y="170" width="40" height="76" rx="18" fill="#5b6b7a"/>
    <rect x="66" y="78" width="294" height="250" rx="96" fill="#c9d6df"/><rect x="98" y="130" width="230" height="148" rx="62" fill="#12343b"/>
    <g class="p-ojos" stroke="none" fill="#8ff0b5"><circle class="p-ojo" cx="162" cy="200" r="20"/><circle class="p-ojo" cx="264" cy="200" r="20"/></g>
    <g fill="none" stroke="#8ff0b5" stroke-width="11">
      <path class="cj c-saluda c-orgulloso" d="M138 168q24-16 48 0M240 168q24-16 48 0"/>
      <path class="cj c-sospecha c-hallazgo" d="M130 164l60 16M238 172q26-22 52-8"/>
      <path class="cj c-susto" d="M136 158q24-20 50-10M240 148q26-10 50 10"/>
      <path class="cj c-confundido" d="M136 158q26-18 52 2M240 178h50"/>
      <path class="cj c-saluda" d="M184 244q28 16 56 0"/>
      <path class="cj c-orgulloso" d="M176 238q37 38 74 0z" fill="#8ff0b5"/>
      <path class="cj c-sospecha" d="M186 252q26-12 54-2"/>
      <path class="cj c-confundido" d="M180 250q12-12 24 0t24 0 24 0"/>
    </g>
    <ellipse class="cj c-susto c-hallazgo" cx="213" cy="250" rx="15" ry="17" fill="#8ff0b5" stroke="none"/>
    <g class="p-lente">
      <circle cx="264" cy="204" r="56" fill="#d9f3f5" stroke="#ffd23f" stroke-width="16"/>
      <g class="p-pupila" stroke="none"><circle cx="264" cy="206" r="26" fill="#12343b"/><circle cx="274" cy="195" r="9" fill="#8ff0b5"/></g>
      <path d="M306 248l48 82" fill="none" stroke="#ffd23f" stroke-width="22"/><circle cx="354" cy="338" r="28" fill="#c9d6df"/>
    </g>
    <g class="p-gorro"><path d="M112 92C110 22 160 4 213 18c56-14 104 6 101 74z" fill="#8a5a2b"/><path d="M114 66h198v28H114z" fill="#e4572e"/><ellipse cx="213" cy="96" rx="164" ry="22" fill="#a96f35"/></g>
    <text class="cj c-confundido" x="372" y="90" font-size="110" font-weight="900" fill="#ffd23f" stroke="none">?</text>
    <text class="cj c-susto c-hallazgo" x="374" y="90" font-size="110" font-weight="900" fill="#ffd23f" stroke="none">!</text>
  </g>
</svg>`;
