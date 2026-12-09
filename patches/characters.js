Bridge.register('characters_viraj_kira', (F, B) => {
  const CFG = {
    viraj: {
      label: 'VIRAJ',
      speed: 4.7,
      dmg: 1.25,
      skin: 0xc87d55,
      suit: 0xd9381e,
      gold: 0xffb703,
      hair: 0x2b1700,
      isViraj: true
    },
    kira: {
      label: 'KIRA',
      speed: 6.3,
      dmg: 0.95,
      skin: 0xd8c3b8,
      suit: 0x161b2e,
      gold: 0x00f5d4,
      hair: 0xf1f5f9,
      isViraj: false
    }
  };

  let pSel = 'viraj';
  let eSel = 'kira';

  function makeModel(scene, c) {
    const g = new THREE.Group();
    g.rotation.order = 'YXZ';

    const box = (w, h, d, col, x, y, z, parent = g, glow = false) => {
      const mat = glow
        ? new THREE.MeshBasicMaterial({ color: col })
        : new THREE.MeshToonMaterial({ color: col });
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      m.position.set(x, y, z);
      if (!glow) {
        const out = new THREE.Mesh(
          new THREE.BoxGeometry(w, h, d),
          new THREE.MeshBasicMaterial({ color: 0x080412, side: THREE.BackSide })
        );
        out.scale.setScalar(1.08);
        m.add(out);
      }
      parent.add(m);
      return m;
    };

    const piv = (x, y) => {
      const p = new THREE.Group();
      p.position.set(x, y, 0);
      g.add(p);
      return p;
    };

    // Torso
    const body = box(c.isViraj ? 0.82 : 0.66, 0.92, 0.42, c.suit, 0, 1.22, 0);
    if (c.isViraj) {
      box(0.86, 0.2, 0.46, c.gold, 0, 0.78, 0); // Solar belt
      box(0.22, 0.22, 0.06, c.gold, 0.14, 1.32, 0.22, g, true); // Sun emblem
    } else {
      box(0.34, 0.09, 0.44, c.gold, 0, 1.34, 0, g, true); // Neon chest bar
      box(0.72, 0.18, 0.46, 0x2a314d, 0, 1.62, 0); // Cyber collar
    }

    // Head
    const head = new THREE.Mesh(
      new THREE.SphereGeometry(0.3, 16, 12),
      new THREE.MeshToonMaterial({ color: c.skin })
    );
    head.position.set(0, 1.96, 0);
    g.add(head);

    if (c.isViraj) {
      box(0.32, 0.16, 0.32, c.hair, 0, 1.84, 0.06); // Beard
      const bun = new THREE.Mesh(
        new THREE.SphereGeometry(0.16, 12, 10),
        new THREE.MeshToonMaterial({ color: c.hair })
      );
      bun.position.set(0, 2.34, -0.06);
      g.add(bun);
    } else {
      box(0.34, 0.11, 0.22, c.gold, 0, 1.98, 0.16, g, true); // Cyber visor
      box(0.36, 0.2, 0.36, c.hair, 0, 2.18, -0.04); // White hair top
      box(0.09, 0.5, 0.09, c.hair, -0.18, 1.88, -0.24); // Braid L
      box(0.09, 0.5, 0.09, c.hair, 0.18, 1.88, -0.24); // Braid R
    }

    // Arms
    const aL = piv(-0.52, 1.56);
    const aR = piv(0.52, 1.56);
    box(0.22, 0.68, 0.22, c.isViraj ? c.skin : c.suit, 0, -0.34, 0, aL);
    box(0.22, 0.68, 0.22, c.isViraj ? c.skin : c.suit, 0, -0.34, 0, aR);

    if (c.isViraj) {
      box(0.26, 0.32, 0.26, c.gold, 0, -0.52, 0, aL);
      box(0.26, 0.32, 0.26, c.gold, 0, -0.52, 0, aR);
    } else {
      // Kira's Dual Neon Blades
      box(0.04, 0.08, 0.95, 0x00f5d4, 0, -0.62, 0.36, aL, true);
      box(0.04, 0.08, 0.95, 0xa855f7, 0, -0.62, 0.36, aR, true);
    }

    // Legs
    const lL = piv(-0.21, 0.75);
    const lR = piv(0.21, 0.75);
    box(0.26, 0.75, 0.26, c.isViraj ? 0x7c1d1d : 0x1e243b, 0, -0.375, 0, lL);
    box(0.26, 0.75, 0.26, c.isViraj ? 0x7c1d1d : 0x1e243b, 0, -0.375, 0, lR);

    if (c.isViraj) {
      box(0.28, 0.32, 0.29, c.gold, 0, -0.55, 0, lL);
      box(0.28, 0.32, 0.29, c.gold, 0, -0.55, 0, lR);
    } else {
      box(0.04, 0.45, 0.28, 0x00f5d4, 0, -0.4, 0, lL, true);
      box(0.04, 0.45, 0.28, 0xa855f7, 0, -0.4, 0, lR, true);
    }

    scene.add(g);
    return { g, aL, aR, lL, lR, body };
  }

  function swapFighter(f, key, x, face) {
    if (!f || !f.g || !f.g.parent) return;
    const sc = f.g.parent;
    sc.remove(f.g);
    const built = makeModel(sc, CFG[key]);
    f.g = built.g;
    f.aL = built.aL;
    f.aR = built.aR;
    f.lL = built.lL;
    f.lR = built.lR;
    f.body = built.body;
    f.x = x;
    f.y = 0;
    f.vy = 0;
    f.hp = 100;
    f.en = 0;
    f.state = 'idle';
    f.t = 0;
    f.done = true;
    f.face = face;
    f.block = false;
    f._char = key;
  }

  B.on('boot', () => {
    const menu = document.getElementById('menu');
    const nm = document.getElementById('nm');
    if (!menu || !nm || document.getElementById('char_pick_bar')) return;

    const bar = document.createElement('div');
    bar.id = 'char_pick_bar';
    bar.className = 'row';
    bar.style.margin = '4px 0';
    bar.innerHTML = `
      <button id="sel_v" style="min-width:105px;padding:8px;background:#d97706">🔥 VIRAJ</button>
      <button id="sel_k" style="min-width:105px;padding:8px;background:#0284c7">⚡ KIRA</button>
    `;
    menu.insertBefore(bar, nm.nextSibling);

    const sync = () => {
      document.getElementById('sel_v').style.outline = pSel === 'viraj' ? '3px solid #ffd23f' : 'none';
      document.getElementById('sel_k').style.outline = pSel === 'kira' ? '3px solid #00f5d4' : 'none';
      nm.value = CFG[pSel].label;
    };

    document.getElementById('sel_v').onclick = () => {
      pSel = 'viraj'; eSel = 'kira'; sync(); F.toast('VIRAJ selected');
    };
    document.getElementById('sel_k').onclick = () => {
      pSel = 'kira'; eSel = 'viraj'; sync(); F.toast('KIRA selected');
    };
    sync();
  });

  B.override(F, 'start', function (orig, ...args) {
    const out = orig.apply(this, args);
    swapFighter(F.P, pSel, -1.6, 1);
    swapFighter(F.E, eSel, 1.6, -1);
    F.cfg.speed = CFG[pSel].speed;
    return out;
  });

  B.on('damage', (dm, att, attacker) => {
    const c = attacker && CFG[attacker._char];
    return c ? dm * c.dmg : dm;
  });
});
