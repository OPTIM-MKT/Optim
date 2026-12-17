// Generador del personaje "Nor" — charrán ártico navegante de Optim
// Todas las poses comparten la misma geometría base; solo cambian ángulos y expresiones.
const C = {
  tinta: '#0B0D12', niebla: '#F4F5F7', blanco: '#FFFFFF', senal: '#3D5BFF',
  azul: '#0A5C88', lima: '#C8FF4D', hielo: '#D6DDFF', grafito: '#5B6170', linea: '#DADDE3',
};

let uid = 0;

// Ala en coordenadas locales: hombro en (0,0), apunta hacia +y (abajo). Forma de guadaña, larga y afilada.
function wing(id, far) {
  const base = far ? '#B7C1F4' : 'url(#' + id + 'wg)';
  const tip = far ? '#2B44D4' : '#3D5BFF';
  const d = 'M -16 2 C 4 -12 30 2 32 34 C 34 76 24 122 6 172 C -4 132 -18 92 -22 52 C -25 26 -26 10 -16 2 Z';
  return `
  <defs>
    <clipPath id="${id}c"><path d="${d}"/></clipPath>
    <linearGradient id="${id}wg" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#C2CBFA"/><stop offset="1" stop-color="#E3E8FF"/>
    </linearGradient>
  </defs>
  <path d="${d}" fill="${base}"/>
  <g clip-path="url(#${id}c)">
    <path d="M -40 112 Q 0 126 50 104 L 50 190 L -40 190 Z" fill="${tip}"/>
    <path d="M -40 140 Q 0 150 50 132" stroke="${far ? '#1F36B8' : '#2C47E6'}" stroke-width="2.5" fill="none"/>
    <path d="M 2 26 Q 10 66 6 104" stroke="${far ? '#9FAEEA' : '#B1BCF3'}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  </g>`;
}

function eye(expr, look) {
  const ex = 229, ey = 150;
  const lx = look === 'up' ? 2 : look === 'fwd' ? 3 : look === 'down' ? 2 : 2;
  const ly = look === 'up' ? -4 : look === 'down' ? 3 : 0;
  const star = (x, y, r) => `<path d="M ${x} ${y - r} Q ${x + r * 0.18} ${y - r * 0.18} ${x + r} ${y} Q ${x + r * 0.18} ${y + r * 0.18} ${x} ${y + r} Q ${x - r * 0.18} ${y + r * 0.18} ${x - r} ${y} Q ${x - r * 0.18} ${y - r * 0.18} ${x} ${y - r} Z" fill="#fff"/>`;
  switch (expr) {
    case 'happy':
      return `<path d="M ${ex - 13} ${ey + 4} Q ${ex} ${ey - 12} ${ex + 13} ${ey + 4}" stroke="#fff" stroke-width="5.5" fill="none" stroke-linecap="round"/>`;
    case 'closed':
      return `<path d="M ${ex - 12} ${ey} Q ${ex} ${ey + 7} ${ex + 12} ${ey}" stroke="#fff" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;
    case 'surprised':
      return `<ellipse cx="${ex}" cy="${ey - 1}" rx="14" ry="15" fill="#fff"/>
        <circle cx="${ex + 2}" cy="${ey - 1}" r="5" fill="${C.tinta}"/>${star(ex + 5, ey - 5, 3.2)}`;
    case 'focus': // párpado firme (determinado)
      return `<ellipse cx="${ex}" cy="${ey}" rx="15" ry="12" fill="#fff"/>
        <circle cx="${ex + lx + 1}" cy="${ey + 1}" r="6.8" fill="${C.tinta}"/>${star(ex + lx + 4, ey - 2, 3.4)}
        <path d="M ${ex - 18} ${ey - 13} L ${ex + 18} ${ey - 4} L ${ex + 18} ${ey - 20} L ${ex - 18} ${ey - 20} Z" fill="${C.tinta}"/>`;
    case 'think':
      return `<ellipse cx="${ex}" cy="${ey}" rx="15" ry="12" fill="#fff"/>
        <circle cx="${ex + 3}" cy="${ey - 4}" r="6.5" fill="${C.tinta}"/>${star(ex + 6, ey - 7, 3.2)}
        <path d="M ${ex - 18} ${ey - 3} L ${ex + 18} ${ey - 11} L ${ex + 18} ${ey - 20} L ${ex - 18} ${ey - 20} Z" fill="${C.tinta}"/>`;
    case 'wink':
      return `<path d="M ${ex - 13} ${ey + 2} L ${ex + 12} ${ey - 3}" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`;
    case 'calm':
      return `<ellipse cx="${ex}" cy="${ey}" rx="15" ry="12" fill="#fff"/>
        <circle cx="${ex + lx}" cy="${ey + ly + 1}" r="6.8" fill="${C.tinta}"/>${star(ex + lx + 3, ey + ly - 2, 3.4)}
        <path d="M ${ex - 18} ${ey - 6} Q ${ex} ${ey - 12} ${ex + 18} ${ey - 6} L ${ex + 18} ${ey - 20} L ${ex - 18} ${ey - 20} Z" fill="${C.tinta}"/>`;
    default: // neutral
      return `<ellipse cx="${ex}" cy="${ey}" rx="15" ry="12.5" fill="#fff"/>
        <circle cx="${ex + lx}" cy="${ey + ly}" r="6.8" fill="${C.tinta}"/>${star(ex + lx + 3, ey + ly - 3, 3.4)}`;
  }
}

function beak(open) {
  const a = open || 0;
  return `
  <g transform="rotate(${a} 262 173)">
    <path d="M 260 172 L 338 173 Q 300 185 262 188 Z" fill="#A6DB2C"/>
  </g>
  <path d="M 256 150 Q 300 157 354 171 Q 300 175 260 175 Z" fill="${C.lima}"/>
  <path d="M 272 158 Q 306 163 334 169" stroke="#E9FFAD" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
}

function head(o) {
  return `
  <g transform="rotate(${o.tilt || 0} 205 205)">
    <circle cx="208" cy="160" r="56" fill="#fff"/>
    <path d="M 168 196 Q 205 214 246 194 L 244 222 L 172 222 Z" fill="#fff"/>
    ${beak(o.beak)}
    <!-- antifaz/gorro tinta con cresta en punta de aguja -->
    <path d="M 266 158 C 264 120 238 101 208 101 C 178 101 156 118 150 140 L 98 152 L 146 166 C 156 180 176 184 196 178 C 220 172 246 170 268 171 Z" fill="${C.tinta}"/>
    ${eye(o.eye || 'neutral', o.look)}
  </g>`;
}

const BODY = 'M 246 194 C 268 222 272 272 264 322 C 256 370 230 405 202 407 C 172 407 146 372 140 322 C 134 272 142 222 168 196 Z';
function body() {
  return `
  <defs><clipPath id="bodyclip${uid}"><path d="${BODY}"/></clipPath></defs>
  <path d="${BODY}" fill="#fff"/>
  <g clip-path="url(#bodyclip${uid})">
    <ellipse cx="136" cy="300" rx="26" ry="140" fill="${C.hielo}" opacity=".55"/>
    <ellipse cx="274" cy="300" rx="16" ry="140" fill="${C.linea}" opacity=".6"/>
    <ellipse cx="200" cy="428" rx="90" ry="30" fill="${C.linea}" opacity=".6"/>
  </g>`;
}

function tail() {
  return `<path d="M 176 372 L 96 446 L 148 414 L 120 470 L 196 392 Z" fill="${C.tinta}"/>`;
}

function legs(o) {
  if (o.tuck) {
    return `<path d="M 186 404 L 178 424 L 166 428" stroke="${C.tinta}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M 216 404 L 224 424 L 238 426" stroke="${C.tinta}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  return `<path d="M 188 404 L 186 442 M 174 444 L 200 444" stroke="${C.tinta}" stroke-width="7" fill="none" stroke-linecap="round"/>
          <path d="M 214 404 L 218 442 M 208 444 L 238 444" stroke="${C.tinta}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
}

function phone(x, y, r) {
  return `<g transform="translate(${x} ${y}) rotate(${r})">
    <rect x="-27" y="-48" width="54" height="96" rx="11" fill="${C.tinta}"/>
    <rect x="-22" y="-42" width="44" height="84" rx="7" fill="#1A2030"/>
    <path d="M -15 -31 v -5 h 5 M 15 -31 v -5 h -5 M -15 31 v 5 h 5 M 15 31 v 5 h -5" stroke="#fff" stroke-width="2" fill="none"/>
    <circle cx="-9" cy="-24" r="3" fill="#FF4D4D"/>
    <rect x="-3" y="-26.5" width="16" height="5" rx="1.5" fill="#fff" opacity=".85"/>
    <path d="M -10 14 L -1 -2 L 6 7 L 10 2 L 17 14 Z" fill="${C.senal}"/>
  </g>`;
}

function sparkles(list) {
  return list.map(([x, y, r, col]) => `<path d="M ${x} ${y - r} Q ${x + r * 0.16} ${y - r * 0.16} ${x + r} ${y} Q ${x + r * 0.16} ${y + r * 0.16} ${x} ${y + r} Q ${x - r * 0.16} ${y + r * 0.16} ${x - r} ${y} Q ${x - r * 0.16} ${y - r * 0.16} ${x} ${y - r} Z" fill="${col || C.lima}"/>`).join('');
}

function scarf(o) {
  const fl = o.jump ? -10 : 0;
  return `<path d="M 176 206 C 160 222 146 236 128 ${244 + fl} L 140 ${226 + fl} L 120 ${230 + fl} C 140 220 154 210 166 200 Z" fill="#2C47E6"/>
  <path d="M 162 194 Q 206 216 252 190 L 256 206 Q 206 236 158 210 Z" fill="${C.senal}"/>
  <path d="M 168 206 Q 206 224 250 202" stroke="#6F86FF" stroke-width="2" fill="none" opacity=".8"/>
  <circle cx="172" cy="208" r="7" fill="#2C47E6"/>`;
}

// Pose → SVG
function nor(o = {}) {
  uid++;
  const id = 'n' + uid;
  const wl = o.wingL ?? 16;   // ala izquierda (detrás del cuerpo)
  const wr = o.wingR ?? -14;  // ala derecha (frente)
  const sL = o.wingLScale || 1, sR = o.wingRScale || 1;
  const lift = o.jump ? -24 : 0;
  const vb = o.viewBox || '10 50 420 430';
  const [vx, vy, vw, vh] = vb.split(' ').map(Number);
  const prop = o.prop === 'phone' ? phone(...(o.phoneAt || [352, 214, 6])) : '';
  const shadow = `<ellipse cx="204" cy="${o.jump ? 452 : 446}" rx="${o.jump ? 56 : 70}" ry="8" fill="${C.tinta}" opacity="${o.shadow ?? 0.18}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${o.w || vw}" height="${o.h || vh}">
  ${o.noShadow ? '' : shadow}
  ${o.fx ? sparkles(o.fx) : ''}
  <g transform="translate(0 ${lift})">
    <g transform="translate(150 246) rotate(${wl}) scale(${-1} ${sL})">${wing(id + 'l', true)}</g>
    ${tail()}
    ${legs(o)}
    ${body()}
    ${head(o)}
    ${scarf(o)}
    <g transform="translate(250 246) rotate(${wr}) scale(1 ${sR})">${wing(id + 'r', false)}</g>
    ${prop}
  </g>
</svg>`;
}

const POSES = {
  principal: { wingL: 14, wingR: -12, eye: 'focus', tilt: -2 },
  saludo: { wingL: 148, wingR: -10, eye: 'happy', beak: 9, tilt: -5 },
  senala: { wingL: 16, wingR: -78, eye: 'neutral', look: 'fwd', beak: 6, tilt: -1 },
  celebra: { wingL: 128, wingR: -122, eye: 'happy', beak: 13, tilt: -12, jump: true, tuck: true,
             fx: [[70, 120, 14], [356, 96, 10, '#3D5BFF'], [340, 300, 8], [64, 300, 9, '#3D5BFF']] },
  piensa: { wingL: 16, wingR: -166, wingRScale: 0.5, eye: 'think', tilt: 6, look: 'up' },
  graba: { wingL: 16, wingR: -104, wingRScale: 0.62, eye: 'focus', tilt: 0, prop: 'phone' },
};

const EXPR = {
  Neutral: { eye: 'neutral' },
  Segura: { eye: 'focus' },
  Feliz: { eye: 'happy', beak: 9 },
  Sorpresa: { eye: 'surprised', beak: 14 },
  Pensativa: { eye: 'think', tilt: 6 },
  Cómplice: { eye: 'wink', beak: 5, tilt: -5 },
};

function portrait(o) {
  return nor({ ...o, viewBox: '86 92 290 150', noShadow: true });
}

module.exports = { nor, POSES, EXPR, portrait, sparkles, C };
