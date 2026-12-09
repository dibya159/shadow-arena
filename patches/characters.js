Bridge.register('characters_viraj_kira', (F, B) => {
  const CHARS = {
    viraj: {
      name: 'VIRAJ',
      title: 'The Solar Vanguard',
      stats: { speed: 4.6, dmgMult: 1.2, rangeMult: 1.0, defMult: 0.9 },
      build(g) {
        const add = (geo, c, x, y, z, rx = 0, ry = 0, rz = 0, p = g) => {
          const m = new THREE.Mesh(geo, new THREE.MeshToonMaterial({ color: c }));
          m.position.set(x, y, z);
          m.rotation.set(rx, ry, rz);
          const o = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0x110500, side: THREE.BackSide }));
          o.scale.setScalar(1.08);
          m.add(o);
          p.add(m);
          return m;
        };
        const pv = (x, y) => { const p = new THREE.Group(); p.position.set(x, y, 0); g.add(p); return p; };

        // Muscular Torso & Glowing Sun Tattoos
        const body = add(new THREE.BoxGeometry(0.82, 0.95, 0.45), 0xc67848, 0, 1.22, 0);
        add(new THREE.TorusGeometry(0.14, 0.025, 8, 16), 0xffaa00, 0.18, 0.22, 0.23, 0, 0, 0, body); // Chest Sun Crest

        // Golden Sun Belt & Red Dhoti Waist
        add(new THREE.BoxGeometry(0.86, 0.24, 0.48), 0x8f1d1d, 0, 0.78, 0);
        add(new THREE.CylinderGeometry(0.15, 0.15, 0.06, 16), 0xffd700, 0, 0.78, 0.25, Math.PI / 2); // Sun Buckle
        add(new THREE.BoxGeometry(0.32, 0.55, 0.06), 0xb82525, 0, 0.48, 0.24); // Front Dhoti Cloth

        // Head, Beard & Top-Knot Bun
        add(new THREE.SphereGeometry(0.3, 16, 12), 0xc67848, 0, 1.98, 0);
        add(new THREE.BoxGeometry(0.34, 0.22, 0.34), 0x1c1410, 0, 1.86, 0.06); // Beard
        add(new THREE.SphereGeometry(0.16, 12, 10), 0x1c1410, 0, 2.34, -0.08); // Hair Bun

        // Arms & Golden Sun Gauntlets
        const aL = pv(-0.56, 1.58), aR = pv(0.56, 1.58);
        add(new THREE.BoxGeometry(0.24, 0.4, 0.24), 0xc67848, 0, -0.2, 0, 0, 0, 0, aL);
        add(new THREE.BoxGeometry(0.24, 0.4, 0.24), 0xc67848, 0, -0.2, 0, 0, 0, 0, aR);
        add(new THREE.BoxGeometry(0.27, 0.36, 0.27), 0xe5a93b, 0, -0.52, 0, 0, 0, 0, aL); // Left Gauntlet
        add(new THREE.BoxGeometry(0.27, 0.36, 0.27), 0xe5a93b, 0, -0.52, 0, 0, 0, 0, aR); // Right Gauntlet

        // Legs (Red Pants + Golden Shin Guards)
        const lL = pv(-0.23, 0.72), lR = pv(0.23, 0.72);
        add(new THREE.BoxGeometry(0.3, 0.42, 0.3), 0x9e1b1b, 0, -0.2, 0, 0, 0, 0, lL);
        add(new THREE.BoxGeometry(0.3, 0.42, 0.3), 0x9e1b1b, 0, -0.2, 0, 0, 0, 0, lR);
        add(new THREE.BoxGeometry(0.26, 0.36, 0.28), 0xd49b35, 0, -0.54, 0.02, 0, 0, 0, lL); // Shin Armor
        add(new THREE.BoxGeometry(0.26, 0.36, 0.28), 0xd49b35, 0, -0.54, 0.02, 0, 0, 0, lR);

        return { body, aL, aR, lL, lR };
      }
    },

    kira: {
      name: 'KIRA',
      title: 'The Cyber Wraith',
      stats: { speed: 6.2, dmgMult: 0.95, rangeMult: 1.35, defMult: 1.05 },
      build(g) {
        const add = (geo, c, x, y, z, rx = 0, ry = 0, rz = 0, p = g, glow = false) => {
          const mat = glow ? new THREE.MeshBasicMaterial({ color: c }) : new THREE.MeshToonMaterial({ color: c });
          const m = new THREE.Mesh(geo, mat);
          m.position.set(x, y, z);
          m.rotation.set(rx, ry, rz);
          if (!glow) {
            const o = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0x050814, side: THREE.BackSide }));
            o.scale.setScalar(1.08);
            m.add(o);
          }
          p.add(m);
          return m;
        };
        const pv = (x, y) => { const p = new THREE.Group(); p.position.set(x, y, 0); g.add(p); return p; };

        // Sleek Cyber-Armor Torso & Neon Core
        const body = add(new THREE.BoxGeometry(0.64, 0.88, 0.38), 0x1a1e2e, 0, 1.2, 0);
        add(new THREE.BoxGeometry(0.28, 0.1, 0.4), 0x00f0ff, 0, 0.18, 0, 0, 0, 0, body, true); // Neon Chest Line
        add(new THREE.BoxGeometry(0.7, 0.2, 0.44), 0x2a2f45, 0, 1.62, 0); // Ninja Scarf Collar

        // Head, Cyber Visor, Mask & White Braids
        add(new THREE.SphereGeometry(0.28, 16, 12), 0xd8c3b8, 0, 1.96, 0);
        add(new THREE.BoxGeometry(0.32, 0.12, 0.22), 0x00f0ff, 0, 1.98, 0.16, 0, 0, 0, g, true); // Glowing Visor
        add(new THREE.BoxGeometry(0.3, 0.16, 0.24), 0x151824, 0, 1.84, 0.12); // Cyber Mask
        add(new THREE.ConeGeometry(0.33, 0.45, 8), 0xe2e8f0, 0, 2.15, -0.05, -0.3); // Silver Hair
        add(new THREE.CylinderGeometry(0.05, 0.03, 0.55, 6), 0xe2e8f0, -0.18, 1.9, -0.25, 0.4, 0, 0.2); // Braid 1
        add(new THREE.CylinderGeometry(0.05, 0.03, 0.55, 6), 0xe2e8f0, 0.18, 1.9, -0.25, 0.4, 0, -0.2); // Braid 2

        // Arms & Dual Void-Blades
        const aL = pv(-0.46, 1.54), aR = pv(0.46, 1.54);
        add(new THREE.BoxGeometry(0.19, 0.68, 0.19), 0x1f2438, 0, -0.32, 0, 0, 0, 0, aL);
        add(new THREE.BoxGeometry(0.19, 0.68, 0.19), 0x1f2438, 0, -0.32, 0, 0, 0, 0, aR);

        // Glowing Void Katanas attached to both hands
        add(new THREE.BoxGeometry(0.04, 0.08, 0.95), 0x00f0ff, 0, -0.62, 0.35, 0, 0, 0, aL, true);
        add(new THREE.BoxGeometry(0.05, 0.09, 0.9), 0xa855f7, 0, -0.62, 0.32, 0, 0, 0, aL, true);
        add(new THREE.BoxGeometry(0.04, 0.08, 0.95), 0x00f0ff, 0, -0.62, 0.35, 0, 0, 0, aR, true);
        add(new THREE.BoxGeometry(0.05, 0.09, 0.9), 0xa855f7, 0, -0.62, 0.32, 0, 0, 0, aR, true);

        // Cyber Legs with Neon Strips
        const lL = pv(-0.18, 0.74), lR = pv(0.18, 0.74);
        add(new THREE.BoxGeometry(0.22, 0.74, 0.24), 0x161926, 0, -0.36, 0, 0, 0, 0, lL);
        add(new THREE.BoxGeometry(0.22, 0.74, 0.24), 0x161926, 0, -0.36, 0, 0, 0, 0, lR);
        add(new THREE.BoxGeometry(0.04, 0.5, 0.26), 0x00f0ff, 0, -0.36, 0, 0, 0, 0, lL, true);
        add(new THREE.BoxGeometry(0.04, 0.5, 0.26), 0xa855f7, 0, -0.36, 0, 0, 0, 0, lR, true);

        return { body, aL, aR, lL, lR };
      }
    }
  };

  let pChoice = 'viraj';
  let eChoice = 'kira';

  // Character Model Rebuild Helper
  function applySkin(fighter, charKey) {
    if (!fighter || !fighter.g) return;
    while (fighter.g.children.length > 0) fighter.g.remove(fighter.g.children[0]);
    const parts = CHARS[charKey].build(fighter.g);
    Object.assign(fighter, parts);
    fighter.charId = charKey;
  }

  // 1. Add Character Select UI to Main Menu
  B.on('boot', () => {
    const menu = document.getElementById('menu');
    const nmInput = document.getElementById('nm');
    const selBox = document.createElement('div');
    selBox.className = 'row';
    selBox.style.margin = '4px 0';
    selBox.innerHTML = `
      <button id="btn_viraj" style="min-width:105px;padding:8px;background:#d97706">🔥 VIRAJ</button>
      <button id="btn_kira" style="min-width:105px;padding:8px;background:#2563eb">⚡ KIRA</button>
    `;
    menu.insertBefore(selBox, nmInput.nextSibling);

    const updateUI = () => {
      document.getElementById('btn_viraj').style.outline = pChoice === 'viraj' ? '3px solid #ffd23f' : 'none';
      document.getElementById('btn_kira').style.outline = pChoice === 'kira' ? '3px solid #00f0ff' : 'none';
      nmInput.value = CHARS[pChoice].name;
    };

    document.getElementById('btn_viraj').onclick = () => { pChoice = 'viraj'; eChoice = 'kira'; updateUI(); F.toast('Selected: VIRAJ (Solar Vanguard)'); };
    document.getElementById('btn_kira').onclick = () => { pChoice = 'kira'; eChoice = 'viraj'; updateUI(); F.toast('Selected: KIRA (Cyber Wraith)'); };
    updateUI();
  });

  // 2. Apply Selected Characters on Fight Start
  B.on('start', () => {
    applySkin(F.P, pChoice);
    applySkin(F.E, eChoice);
    F.cfg.speed = CHARS[pChoice].stats.speed;
  });

  // 3. Apply Character-Specific Damage & Special Effects
  B.on('damage', (dm, att, attacker, defender) => {
    const cId = attacker.charId;
    if (!cId || !CHARS[cId]) return dm;
    let mod = dm * CHARS[cId].stats.dmgMult;
    if (att === 'special') {
      // Viraj = Solar Slam (High Knockback), Kira = Void Dash (Extra Burst Damage)
      if (cId === 'viraj') defender.x += attacker.face * 1.1;
      if (cId === 'kira') { attacker.x += attacker.face * 0.9; mod *= 1.15; }
    }
    return mod;
  });
});
           
