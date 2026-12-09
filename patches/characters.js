Bridge.register('characters_viraj_kira', (F, B) => {
  const CHARS = {
    viraj: {
      name: 'VIRAJ',
      speed: 4.7,
      dmgMult: 1.25,
      bodyCol: 0xd9381e,     // Crimson / Red-Gold Solar theme
      accentCol: 0xffb703,   // Golden Solar highlights
      hairCol: 0x2b1700,     // Dark brown bun & beard
      skinCol: 0xc87d55,     // Warm bronze skin
      hasBlades: false,
      isViraj: true
    },
    kira: {
      name: 'KIRA',
      speed: 6.3,
      dmgMult: 0.95,
      bodyCol: 0x161b2e,     // Dark Cyber Wraith armor
      accentCol: 0x00f5d4,   // Neon Cyan / Void glow
      hairCol: 0xf1f5f9,     // Silver-white hair & braids
      skinCol: 0xd8c3b8,
      hasBlades: true,
      isViraj: false
    }
  };

  let pChoice = 'viraj';
  let eChoice = 'kira';

  // Custom 3D Fighter Builder (replaces old basic box fighter)
  function buildFighterMesh(scene, cfg) {
    const g = new THREE.Group();
    g.rotation.order = 'YXZ';

    const toon = (geo, col, x, y, z, p = g, rx = 0, ry = 0, rz = 0) => {
      const m = new THREE.Mesh(geo, new THREE.MeshToonMaterial({ color: col }));
      m.position.set(x, y, z);
      m.rotation.set(rx, ry, rz);
      const out = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0x090514, side: THREE.BackSide }));
      out.scale.setScalar(1.09);
      m.add(out);
      p.add(m);
      return m;
    };

    const neon = (geo, col, x, y, z, p = g, rx = 0, ry = 0, rz = 0) => {
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: col }));
      m.position.set(x, y, z);
      m.rotation.set(rx, ry, rz);
      p.add(m);
      return m;
    };

    const pivot = (x, y) => {
      const p = new THREE.Group();
      p.position.set(x, y, 0);
      g.add(p);
      return p;
    };

    // Torso
    const w = cfg.isViraj ? 0.82 : 0.66;
    const body = toon(new THREE.BoxGeometry(w, 0.92, 0.42), cfg.bodyCol, 0, 1.22, 0);

    // Chest / Waist Emblem
    if (cfg.isViraj) {
      neon(new THREE.RingGeometry(0.08, 0.16, 16), cfg.accentCol, 0.16, 1.32, 0.22);
      toon(new THREE.BoxGeometry(w + 0.04, 0.2, 0.46), cfg.accentCol, 0, 0.78, 0); // Solar belt
    } else {
      neon(new THREE.BoxGeometry(0.32, 0.08, 0.44), cfg.accentCol, 0, 1.35, 0); // Cyber chest stripe
      toon(new THREE.BoxGeometry(w + 0.06, 0.18, 0.46), 0x2a314d, 0, 1.62, 0); // Scarf collar
    }

    // Head
    toon(new THREE.SphereGeometry(0.3, 16, 12), cfg.skinCol, 0, 1.96, 0);

    if (cfg.isViraj) {
      // Beard + Top Bun
      toon(new THREE.BoxGeometry(0.32, 0.18, 0.32), cfg.hairCol, 0, 1.84, 0.06);
      toon(new THREE.SphereGeometry(0.16, 12, 10), cfg.hairCol, 0, 2.34, -0.06);
    } else {
      // Cyber Visor + White Braids
      neon(new THREE.BoxGeometry(0.34, 0.11, 0.22), cfg.accentCol, 0, 1.98, 0.16);
      toon(new THREE.ConeGeometry(0.34, 0.42, 8), cfg.hairCol, 0, 2.15, -0.04, g, -0.25);
      toon(new THREE.CylinderGeometry(0.045, 0.03, 0.52, 6), cfg.hairCol, -0.18, 1.88, -0.24, g, 0.35, 0, 0.2);
      toon(new THREE.CylinderGeometry(0.045, 0.03, 0.52, 6), cfg.hairCol, 0.18, 1.88, -0.24, g, 0.35, 0, -0.2);
    }

    // Arms
    const aL = pivot(-0.52, 1.56);
    const aR = pivot(0.52, 1.56);
    toon(new THREE.BoxGeometry(0.22, 0.68, 0.22), cfg.isViraj ? cfg.skinCol : cfg.bodyCol, 0, -0.34, 0, aL);
    toon(new THREE.BoxGeometry(0.22, 0.68, 0.22), cfg.isViraj ? cfg.skinCol : cfg.bodyCol, 0, -0.34, 0, aR);

    if (cfg.isViraj) {
      // Golden Gauntlets
      toon(new THREE.BoxGeometry(0.26, 0.32, 0.26), cfg.accentCol, 0, -0.52, 0, aL);
      toon(new THREE.BoxGeometry(0.26, 0.32, 0.26), cfg.accentCol, 0, -0.52, 0, aR);
    }

    if (cfg.hasBlades) {
      // Kira's Dual Neon Void-Blades
      neon(new THREE.BoxGeometry(0.035, 0.07, 0.95), 0x00f5d4, 0, -0.62, 0.36, aL);
      neon(new THREE.BoxGeometry(0.035, 0.07, 0.95), 0xa855f7, 0, -0.62, 0.36, aR);
    }

    // Legs
    const lL = pivot(-0.21, 0.75);
    const lR = pivot(0.21, 0.75);
    toon(new THREE.BoxGeometry(0.26, 0.75, 0.26), cfg.isViraj ? 0x7c1d1d : 0x1e243b, 0, -0.375, 0, lL);
    toon(new THREE.BoxGeometry(0.26, 0.75, 0.26), cfg.isViraj ? 0x7c1d1d : 0x1e243b, 0, -0.375, 0, lR);

    if (cfg.isViraj) {
      // Golden Shin Armor
      toon(new THREE.BoxGeometry(0.28, 0.32, 0.29), cfg.accentCol, 0, -0.55, 0, lL);
      toon(new THREE.BoxGeometry(0.28, 0.32, 0.29), cfg.accentCol, 0, -0.55, 0, lR);
    } else {
      // Neon Leg Accents
      neon(new THREE.BoxGeometry(0.035, 0.45, 0.28), cfg.accentCol, 0, -0.4, 0, lL);
      neon(new THREE.BoxGeometry(0.035, 0.45, 0.28), 0xa855f7, 0, -0.4, 0, lR);
    }

    scene.add(g);
    return {
      g, aL, aR, lL, lR, body,
      x: 0, y: 0, vy: 0, hp: 100, en: 0,
      state: 'idle', t: 0, max: 1, done: true, face: 1, mv: 0, block: false,
      charKey: cfg.name.toLowerCase()
    };
  }

  // UI Selector Buttons in Menu
  B.on('boot', () => {
    const menu = document.getElementById('menu');
    const nm = document.getElementById('nm');
    const row = document.createElement('div');
    row.className = 'row';
    row.style.margin = '4px 0';
    row.innerHTML = `
      <button id="pick_viraj" style="min-width:105px;padding:8px;background:#d97706">🔥 VIRAJ</button>
      <button id="pick_kira" style="min-width:105px;padding:8px;background:#0284c7">⚡ KIRA</button>
    `;
    menu.insertBefore(row, nm.nextSibling);

    const refresh = () => {
      document.getElementById('pick_viraj').style.outline = pChoice === 'viraj' ? '3px solid #ffd23f' : 'none';
      document.getElementById('pick_kira').style.outline = pChoice === 'kira' ? '3px solid #00f5d4' : 'none';
      nm.value = CHARS[pChoice].name;
    };

    document.getElementById('pick_viraj').onclick = () => {
      pChoice = 'viraj';
      eChoice = 'kira';
      refresh();
      F.toast('VIRAJ Selected');
    };

    document.getElementById('pick_kira').onclick = () => {
      pChoice = 'kira';
      eChoice = 'viraj';
      refresh();
      F.toast('KIRA Selected');
    };

    refresh();
  });

  // Override F.start so Player & Enemy get rebuilt with chosen character skins
  B.override(F, 'start', function (orig, ...args) {
    const res = orig.apply(this, args);

    if (F.P && F.P.g && F.P.g.parent) {
      const sc = F.P.g.parent;
      sc.remove(F.P.g);
      sc.remove(F.E.g);

      const newP = buildFighterMesh(sc, CHARS[pChoice]);
      const newE = buildFighterMesh(sc, CHARS[eChoice]);

      Object.assign(newP, { x: -1.6, y: 0, vy: 0, hp: 100, en: 0, state: 'idle', t: 0, done: true, face: 1, block: false });
      Object.assign(newE, { x: 1.6, y: 0, vy: 0, hp: 100, en: 0, state: 'idle', t: 0, done: true, face: -1, block: false });

      // Mutate F.P and F.E references in-place so game.js loop reads updated objects
      for (const k in F.P) delete F.P[k];
      Object.assign(F.P, newP);

      for (const k in F.E) delete F.E[k];
      Object.assign(F.E, newE);

      F.cfg.speed = CHARS[pChoice].speed;
    }

    return res;
  });

  // Character-specific damage & special move behavior
  B.on('damage', (dm, att, attacker) => {
    const cfg = CHARS[attacker && attacker.charKey];
    if (!cfg) return dm;
    let out = dm * cfg.dmgMult;
    if (att === 'special' && cfg.isViraj) out *= 1.2;
    return out;
  });
});
                                    
