// Parser CSV compatible con RFC 4180: campos entre comillas, comas dentro de
// un campo, comillas escapadas (""), saltos CRLF/LF y campos vacíos.
export function parseCSV(text) {
  if (!text) return [];
  const src = text.charCodeAt(0) === 0xfeff ? text.slice(1) : text;

  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < src.length; i += 1) {
    const ch = src[i];

    if (inQuotes) {
      if (ch === '"') {
        if (src[i + 1] === '"') {
          field += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
      continue;
    }

    if (ch === '"' && field === '') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field);
      field = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && src[i + 1] === '\n') i += 1;
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }
  if (field !== '' || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  const filled = rows.filter((r) => r.some((v) => v.trim() !== ''));
  if (filled.length < 2) return [];

  const headers = filled[0].map((h) => h.trim().toLowerCase());
  return filled.slice(1).map((raw) => {
    // Si sobran columnas, es texto con comas sin comillas: se vuelve a unir
    // todo en la última columna (el enunciado).
    let values = raw;
    if (raw.length > headers.length) {
      values = [...raw.slice(0, headers.length - 1), raw.slice(headers.length - 1).join(',')];
    }
    const obj = {};
    headers.forEach((header, i) => {
      obj[header] = (values[i] ?? '').trim();
    });
    return obj;
  });
}
