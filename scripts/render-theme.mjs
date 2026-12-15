// Run with `node scripts/render-theme.mjs` to regenerate the local SVG artwork.
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const art = fileURLToPath(new URL('../art/', import.meta.url));
const themes = {
  dark: { background: '#0d1117', panel: '#161b22', border: '#30363d', empty: '#21262d', ink: '#f0f6fc', muted: '#8b949e', levels: ['#0e4429', '#006d32', '#26a641', '#39d353'] },
  light: { background: '#ffffff', panel: '#f6f8fa', border: '#d0d7de', empty: '#ebedf0', ink: '#1f2328', muted: '#57606a', levels: ['#9be9a8', '#40c463', '#30a14e', '#216e39'] },
};

const font = {
  A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
  C: ['01111', '10000', '10000', '10000', '10000', '10000', '01111'],
  E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
  H: ['10001', '10001', '10001', '11111', '10001', '10001', '10001'],
  I: ['11111', '00100', '00100', '00100', '00100', '00100', '11111'],
  J: ['00111', '00010', '00010', '00010', '10010', '10010', '01100'],
  M: ['10001', '11011', '10101', '10101', '10001', '10001', '10001'],
  N: ['10001', '11001', '11001', '10101', '10011', '10011', '10001'],
  O: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
  R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
  S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'],
  Y: ['10001', '10001', '01010', '00100', '00100', '00100', '00100'],
};

const escape = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;');

function square(x, y, size, fill, delay = 0, animated = true) {
  return `  <rect x="${x}" y="${y}" width="${size}" height="${size}" rx="2" fill="${fill}"${animated ? ` class="tile" style="--delay:${delay.toFixed(2)}s"` : ''}/>`;
}

function text(x, y, value, size, fill) {
  return `  <text x="${x}" y="${y}" font-family="ui-monospace, SFMono-Regular, Consolas, monospace" font-size="${size}" fill="${fill}">${escape(value)}</text>`;
}

function pixelText(value, x, y, step, theme) {
  const result = [];
  [...value].forEach((letter, index) => {
    if (letter === ' ') return;
    font[letter].forEach((row, rowIndex) => {
      [...row].forEach((pixel, column) => {
        const lit = pixel === '1';
        result.push(square(x + (index * 6 + column) * step, y + rowIndex * step, step - 2,
          lit ? theme.levels[3] : theme.empty, index * 0.16 + rowIndex * 0.035, lit));
      });
    });
  });
  return result;
}

function svg(name, title, width, height, themeName, content) {
  const theme = themes[themeName];
  const output = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="title">
  <title id="title">${escape(title)}</title>
  <style>
    .tile { animation: assemble 12s ease-in-out infinite; animation-delay: var(--delay); transform-box: fill-box; transform-origin: center; }
    @keyframes assemble {
      0%, 7% { opacity: .18; transform: scale(.65); }
      24%, 78% { opacity: 1; transform: scale(1); }
      94%, 100% { opacity: .18; transform: scale(.65); }
    }
    @media (prefers-reduced-motion: reduce) { .tile { animation: none; opacity: 1; transform: none; } }
  </style>
  <rect x="1" y="1" width="${width - 2}" height="${height - 2}" rx="14" fill="${theme.background}" stroke="${theme.border}"/>
${content.join('\n')}
</svg>
`;
  writeFileSync(`${art}${name}-${themeName}.svg`, output);
}

for (const [themeName, theme] of Object.entries(themes)) {
  const header = [text(44, 43, 'MCA CANDIDATE · MIT MANIPAL · INDIA', 15, theme.muted)];
  header.push(...pixelText('RIAN JOY', 44, 78, 10, theme));
  header.push(...pixelText('MASCARENHAS', 44, 171, 10, theme));
  header.push(text(44, 294, 'Full-Stack Web Engineering · Applied Machine Learning', 18, theme.ink));
  // A decorative contribution-grid pattern, independent of real activity data.
  for (let column = 0; column < 22; column++) {
    for (let row = 0; row < 9; row++) {
      const level = (column * 7 + row * 3) % 7;
      header.push(square(788 + column * 19, 78 + row * 19, 14,
        level < 4 ? theme.levels[level] : theme.empty, column * 0.08 + row * 0.04, level < 4));
    }
  }
  svg('banner', 'Rian Joy Mascarenhas — Full-Stack Web Engineering and Applied Machine Learning', 1280, 340, themeName, header);

  const log = [text(28, 37, '$ git log', 16, theme.muted)];
  for (let index = 0; index < 4; index++) {
    const x = 205 + index * 235;
    log.push(`  <path d="M${x} 31h215" stroke="${theme.border}" stroke-width="2"/>`);
    log.push(square(x, 24, 14, theme.levels[3], index * 0.3));
    for (let block = 0; block < 8; block++) {
      log.push(square(x + 25 + block * 19, 27, 8, theme.levels[block % 4], index * 0.3 + block * 0.08));
    }
  }
  svg('log', 'Animated commit branches', 1280, 64, themeName, log);

  const tools = [
    ['Py', 'Python'], ['C++', 'C++'], ['php', 'PHP'], ['<>', 'HTML5'],
    ['#', 'CSS3'], ['JS', 'JavaScript'], ['Fl', 'Flask'], ['M', 'MongoDB'],
    ['SQL', 'MySQL'], ['sk', 'scikit-learn'], ['git', 'Git'], ['GH', 'GitHub'],
    ['</>', 'VS Code'], ['API', 'Postman'],
  ];
  const stack = [];
  tools.forEach(([symbol, label], index) => {
    const x = 24 + (index % 7) * 176;
    const y = 24 + Math.floor(index / 7) * 144;
    stack.push(`  <g class="tile" style="--delay:${(index * 0.12).toFixed(2)}s">`);
    stack.push(`  <rect x="${x}" y="${y}" width="160" height="126" rx="4" fill="${theme.panel}" stroke="${theme.border}"/>`);
    stack.push(square(x + 14, y + 14, 8, theme.levels[3], 0, false));
    stack.push(text(x + 18, y + 67, symbol, 29, theme.levels[3]));
    stack.push(text(x + 18, y + 103, label, 16, theme.ink));
    stack.push('  </g>');
  });
  svg('stack', 'Python, C++, PHP, HTML5, CSS3, JavaScript, Flask, MongoDB, MySQL, scikit-learn, Git, GitHub, VS Code, Postman', 1280, 318, themeName, stack);

  const compactStack = [];
  tools.forEach(([symbol, label], index) => {
    const x = 12 + (index % 2) * 148;
    const y = 12 + Math.floor(index / 2) * 92;
    compactStack.push(`  <g class="tile" style="--delay:${(index * 0.12).toFixed(2)}s">`);
    compactStack.push(`  <rect x="${x}" y="${y}" width="136" height="80" rx="4" fill="${theme.panel}" stroke="${theme.border}"/>`);
    compactStack.push(text(x + 14, y + 35, symbol, 24, theme.levels[3]));
    compactStack.push(text(x + 14, y + 63, label, 14, theme.ink));
    compactStack.push('  </g>');
  });
  svg('stack-mobile', 'Technology tiles', 320, 656, themeName, compactStack);

  const subtitle = [
    text(30, 34, 'MCA Candidate at MIT Manipal, India', 18, theme.ink),
    text(30, 69, 'Building Full-Stack Web Apps & ML Tools', 18, theme.ink),
    text(30, 104, 'Python · Flask · scikit-learn · PHP · C++', 18, theme.muted),
  ];
  for (let index = 0; index < 3; index++) {
    subtitle.push(square(850 + index * 26, 50, 16, theme.levels[index + 1], index * 0.25));
  }
  svg('intro', 'MCA Candidate at MIT Manipal, India; Building Full-Stack Web Apps & ML Tools; Python, Flask, scikit-learn, PHP, C++', 960, 130, themeName, subtitle);
  const compactIntro = [
    text(18, 30, 'MCA Candidate at', 15, theme.ink),
    text(18, 53, 'MIT Manipal, India', 15, theme.ink),
    text(18, 87, 'Building Full-Stack Web Apps', 15, theme.ink),
    text(18, 110, '& ML Tools', 15, theme.ink),
    text(18, 144, 'Python · Flask · scikit-learn', 14, theme.muted),
    text(18, 166, 'PHP · C++', 14, theme.muted),
  ];
  svg('intro-mobile', 'Profile introduction', 320, 190, themeName, compactIntro);

  for (const [name, label] of [['email', 'Email'], ['github', 'GitHub'], ['contact-portfolio', 'Portfolio']]) {
    const button = [square(19, 20, 12, theme.levels[3], 0), text(48, 35, label, 19, theme.ink)];
    svg(name, label, 180, 54, themeName, button);
  }

  const shapes = {
    matchday: ['0011100', '0100010', '1001001', '1011101', '1001001', '0100010', '0011100'],
    warehouse: ['0001000', '0011100', '0111110', '1100011', '1010101', '1010101', '1111111'],
    campus: ['0001000', '0011100', '1111111', '0101010', '0101010', '0101010', '1111111'],
    portfolio: ['1111111', '1000001', '1111111', '1000001', '1011101', '1010001', '1111111'],
    coursework: ['1110111', '1010101', '1010101', '1010101', '1010101', '1111111', '0001000'],
  };
  for (const [name, shape] of Object.entries(shapes)) {
    const cover = [];
    for (let row = 0; row < 7; row++) {
      for (let column = 0; column < 7; column++) {
        cover.push(square(27 + column * 10, 18 + row * 10, 7,
          shape[row][column] === '1' ? theme.levels[3] : theme.empty, column * 0.1 + row * 0.04));
      }
    }
    for (let column = 0; column < 68; column++) {
      for (let row = 0; row < 4; row++) {
        const active = (column + row * 7 + name.length) % 11 < 4;
        cover.push(square(133 + column * 16, 27 + row * 14, 9,
          active ? theme.levels[(column + row) % 4] : theme.empty, column * 0.045 + row * 0.12, active));
      }
    }
    svg(name, `${name} contribution-square artwork`, 1280, 106, themeName, cover);
  }

  const footer = [];
  for (let index = 0; index < 60; index++) {
    footer.push(square(44 + index * 20, 27, 12, theme.levels[Math.floor(index / 15)], index * 0.06));
  }
  svg('footer', 'Animated contribution-square progress bar', 1280, 68, themeName, footer);
}
