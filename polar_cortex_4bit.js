(() => {
  const S = 760, C = S >> 1, R_MAX = 355;
  const maxColat = 90 - (-59.0);
  const palFlat = [
    12,35,75, 22,72,138, 45,118,188, 82,158,216, 128,196,235, 182,226,246,
    165,212,148, 196,222,160, 226,214,166, 210,186,140, 188,164,142, 244,246,250,
    255,255,255, 145,45,245, 255,115,0, 225,15,35
  ];
  const rings = [
    { lat: 81.5, count: 1, baseH: 1.5, varH: 0 }, { lat: 67.4, count: 6, baseH: 3.5, varH: 0.6 },
    { lat: 52.3, count: 12, baseH: 7.0, varH: 1.2 }, { lat: 36.4, count: 18, baseH: 9.8, varH: 1.2 },
    { lat: 19.3, count: 24, baseH: 7.6, varH: 1.2 }, { lat: 0.0, count: 30, baseH: 3.8, varH: 1.0 },
    { lat: -23.3, count: 36, baseH: 1.6, varH: 0.6 }, { lat: -59.0, count: 42, baseH: 0.4, varH: 0.4 }
  ];
  const areas = [];
  rings.forEach((r, rIdx) => {
    const phi = r.lat * Math.PI / 180, phase = (rIdx % 2) * (180 / r.count);
    for (let i = 0; i < r.count; i++) {
      const lam = (-180 + (360 / r.count) * i + phase) * Math.PI / 180;
      let h = r.baseH + (Math.sin(lam * 2 + rIdx * 0.7) * 0.7 + Math.cos(lam * 5 - rIdx) * 0.3) * r.varH;
      if (rIdx === 3 && (i === 8 || i === 9)) h = 11;
      if (rIdx === 7 && (i === 20 || i === 21)) h = 0;
      areas.push({ x: Math.cos(phi)*Math.cos(lam), y: Math.cos(phi)*Math.sin(lam), z: Math.sin(phi), h: Math.max(0, Math.min(11, h)) });
    }
  });
  const elev = new Float32Array(S * S).fill(-1), raw = new Uint8Array(S * S);
  for (let py = 0; py < S; py++) {
    for (let px = 0; px < S; px++) {
      const dx = px - C, dy = py - C, distR = Math.hypot(dx, dy);
      if (distR > R_MAX) continue;
      const phi = (90 - (distR / R_MAX) * maxColat) * Math.PI / 180;
      const lam = Math.atan2(dx, dy);
      const cP = Math.cos(phi), sP = Math.sin(phi);
      const vx = cP * Math.cos(lam), vy = cP * Math.sin(lam), vz = sP;
      let sW = 0, sH = 0;
      for (let k = 0; k < areas.length; k++) {
        const a = areas[k], w = Math.exp(-(1 - (vx*a.x + vy*a.y + vz*a.z)) * 45);
        sW += w; sH += w * a.h;
      }
      elev[py * S + px] = sH / sW;
    }
  }
  for (let py = 0; py < S; py++) {
    for (let px = 0; px < S; px++) {
      const idx = py * S + px, e = elev[idx];
      if (e < 0) { raw[idx] = 0; continue; }
      const eL = elev[py * S + Math.max(0, px - 1)], eU = elev[Math.max(0, py - 1) * S + px];
      const sh = ((eL >= 0 ? e - eL : 0) + (eU >= 0 ? e - eU : 0)) * 1.2;
      let v = Math.round(e + sh);
      raw[idx] = e < 5.5 ? Math.max(0, Math.min(5, v)) : Math.max(6, Math.min(11, v));
    }
  }
  const setPx = (x, y, c) => { if (x >= 0 && x < S && y >= 0 && y < S) raw[y * S + x] = c; };
  for (let r = 0; r <= R_MAX; r += 6) { setPx(C, C + r, 12); setPx(C, C + r + 1, 0); }
  const rEq = Math.round((90 / maxColat) * R_MAX);
  for (let deg = 0; deg < 360; deg += 2) {
    const rad = deg * Math.PI / 180;
    setPx(Math.round(C + rEq * Math.sin(rad)), Math.round(C + rEq * Math.cos(rad)), deg % 4 === 0 ? 12 : 0);
  }
  const fMap = new Map([
    ['0',[7,5,5,5,7]],['1',[2,6,2,2,7]],['2',[7,1,7,4,7]],['3',[7,1,7,1,7]],['4',[5,5,7,1,1]],
    ['5',[7,4,7,1,7]],['6',[7,4,7,5,7]],['7',[7,1,2,4,4]],['8',[7,5,7,5,7]],['9',[7,5,7,1,7]],
    [':',[0,2,0,2,0]],['A',[2,5,7,5,5]],['B',[6,5,6,5,6]],['C',[7,4,4,4,7]],['D',[6,5,5,5,6]],
    ['E',[7,4,7,4,7]],['F',[7,4,7,4,4]],['G',[7,4,5,5,7]],['H',[5,5,7,5,5]],['I',[7,2,2,2,7]],
    ['L',[4,4,4,4,7]],['M',[5,7,5,5,5]],['N',[5,7,7,5,5]],['O',[7,5,5,5,7]],['P',[7,5,7,4,4]],
    ['R',[6,5,6,5,5]],['S',[7,4,7,1,7]],['T',[7,2,2,2,2]],['U',[5,5,5,5,7]],['V',[5,5,5,5,2]],
    ['W',[5,5,5,7,5]],['Y',[5,5,2,2,2]]
  ]);
  const draw = (px, py, txt, col, rad) => {
    for (let dy = -rad; dy <= rad; dy++) for (let dx = -rad; dx <= rad; dx++) {
      const d = Math.abs(dx) + Math.abs(dy);
      if (d === rad) setPx(px + dx, py + dy, 12); else if (d < rad) setPx(px + dx, py + dy, col);
    }
    const tw = txt.length * 4 + 3, th = 7;
    let tx = px + rad + 2; if (tx + tw >= S) tx = px - tw - rad - 1;
    let ty = Math.max(2, Math.min(S - th - 2, py - 3));
    for (let by = 0; by < th; by++) for (let bx = 0; bx < tw; bx++) setPx(tx + bx, ty + by, 12);
    for (let ci = 0; ci < txt.length; ci++) {
      const g = fMap.get(txt.charAt(ci)); if (!g) continue;
      for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) if ((g[r] >> (2 - c)) & 1) setPx(tx + 2 + ci * 4 + c, ty + 1 + r, col);
    }
  };
  const hubs = [
    ["HIP",-59,0,1],["EC",-52,-26,1],["PCC",-23.3,0,1],["DACC",-23.3,-165,1],["DLPFC",0,155,1],["AG",0,-35,1],["AINS",67.4,150,1],
    ["FP10",0,112,2],["DMPFC",0,-155,2],["ATL",0,35,2],["OFC",-23.3,138,2],["AMYG",-59,42,2],["IPS",19.3,-65,2],
    ["FEF",36.4,118,2],["V1",36.4,0,2],["FFC",52.3,25,2],["MT",19.3,-25,2],["BROCA",19.3,135,2],["SMA",36.4,155,2],
    ["IG",81.5,0,3],["FOP",67.4,-135,3],["S2",52.3,-125,3],["M1",36.4,-155,3],["S1",36.4,-115,3],["A1",36.4,75,3],
    ["PM6",36.4,-75,3],["WERN",19.3,65,3],["AIP",19.3,-105,3],["VIP",52.3,-80,3],["SPL5",19.3,-145,3],
    ["VMPFC",-23.3,102,3],["MCC",-23.3,-125,3],["PCUN",-23.3,-42,3],["RSC",-40,-12,3],["A25",-59,162,3]
  ];
  hubs.forEach(h => {
    const r = ((90 - h[1]) / maxColat) * R_MAX, lam = h[2] * Math.PI / 180;
    const px = Math.round(C + r * Math.sin(lam)), py = Math.round(C + r * Math.cos(lam));
    draw(px, py, h[0], h[3] === 1 ? 15 : (h[3] === 2 ? 14 : 13), 6 - h[3]);
  });
  draw(14, 14, "T1:7", 15, 5); draw(14, 28, "T2:12", 14, 4); draw(14, 42, "T3:16", 13, 3);

  const tbl = new Uint32Array(256);
  for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1); tbl[n] = c; }
  const crc = b => { let c = 0xffffffff; for (let i = 0; i < b.length; i++) c = tbl[(c ^ b[i]) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
  const chk = (t, d) => {
    const u = new Uint8Array(12 + d.length), v = new DataView(u.buffer); v.setUint32(0, d.length);
    for (let i = 0; i < 4; i++) u[4 + i] = t.charCodeAt(i); u.set(d, 8); v.setUint32(8 + d.length, crc(u.subarray(4, 8 + d.length))); return u;
  };
  const rb = S >> 1, sl = new Uint8Array(S * (1 + rb));
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x += 2) sl[y * (1 + rb) + 1 + (x >> 1)] = ((raw[y * S + x] & 15) << 4) | (raw[y * S + x + 1] & 15);
  let a1 = 1, a2 = 0; for (let i = 0; i < sl.length; i++) { a1 = (a1 + sl[i]) % 65521; a2 = (a2 + a1) % 65521; }
  const blks = [new Uint8Array([120, 1])];
  for (let p = 0; p < sl.length; p += 65535) {
    const l = Math.min(65535, sl.length - p), h = new Uint8Array(5);
    h[0] = p + l === sl.length ? 1 : 0; h[1] = l & 255; h[2] = l >> 8; h[3] = ~l & 255; h[4] = ~l >> 8;
    blks.push(h, sl.subarray(p, p + l));
  }
  const ad = new Uint8Array(4); new DataView(ad.buffer).setUint32(0, ((a2 << 16) | a1) >>> 0); blks.push(ad);
  const idat = new Uint8Array(blks.reduce((s, b) => s + b.length, 0)); let off = 0; blks.forEach(b => { idat.set(b, off); off += b.length; });
  const ihdr = new Uint8Array(13); new DataView(ihdr.buffer).setUint32(0, S); new DataView(ihdr.buffer).setUint32(4, S); ihdr.set([4, 3], 8);
  const blob = new Blob([new Uint8Array([137,80,78,71,13,10,26,10]), chk("IHDR", ihdr), chk("PLTE", new Uint8Array(palFlat)), chk("IDAT", idat), chk("IEND", new Uint8Array(0))], { type: "image/png" });
  const link = document.createElement("a"); link.download = "cortex_polar_35hubs_4bit.png"; link.href = URL.createObjectURL(blob); link.click();
})();
