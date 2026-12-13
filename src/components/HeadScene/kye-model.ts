import {
  BoxGeometry,
  BufferGeometry,
  Color,
  DataTexture,
  DoubleSide,
  Group,
  IcosahedronGeometry,
  Mesh,
  MeshToonMaterial,
  NearestFilter,
  RedFormat,
  SphereGeometry,
} from 'three';

/** Flat cartoon palette, sampled from Kye's photo. */
const PALETTE = {
  skin: '#EBA584',
  skinShade: '#D98C70',
  beard: '#B4552A',
  beardDark: '#94431F',
  eye: '#2B211D',
  teeth: '#FFF8EE',
} as const;

type Vec3 = [number, number, number];

/**
 * Builds the low-poly cartoon head: chunky facets, three-band toon shading.
 * `userData.head` is the group to nod and tilt.
 */
export function makeKye(): Group {
  const tones = new Uint8Array([115, 185, 255]);
  const gradientMap = new DataTexture(tones, tones.length, 1, RedFormat);
  gradientMap.minFilter = NearestFilter;
  gradientMap.magFilter = NearestFilter;
  gradientMap.needsUpdate = true;

  const materials = new Map<string, MeshToonMaterial>();
  const material = (hex: string) => {
    let m = materials.get(hex);
    if (!m) {
      m = new MeshToonMaterial({ color: new Color(hex), gradientMap, side: DoubleSide });
      materials.set(hex, m);
    }
    return m;
  };

  // Deterministic jitter so the facets feel hand-cut rather than perfect.
  let seed = 7;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647 - 0.5;
  };

  /** Jitter shared vertices, then split faces so each one shades flat. */
  const facet = (geo: BufferGeometry, jitter = 0): BufferGeometry => {
    if (jitter) {
      const p = geo.getAttribute('position');
      const offsets = new Map<string, Vec3>();
      for (let i = 0; i < p.count; i++) {
        const key = `${p.getX(i).toFixed(3)},${p.getY(i).toFixed(3)},${p.getZ(i).toFixed(3)}`;
        let o = offsets.get(key);
        if (!o) {
          o = [rnd() * jitter, rnd() * jitter, rnd() * jitter];
          offsets.set(key, o);
        }
        p.setXYZ(i, p.getX(i) + o[0], p.getY(i) + o[1], p.getZ(i) + o[2]);
      }
    }
    const flat = geo.index ? geo.toNonIndexed() : geo;
    flat.computeVertexNormals();
    return flat;
  };

  const add = (parent: Group, geo: BufferGeometry, hex: string, pos?: Vec3, scale?: Vec3, rot?: Vec3) => {
    const mesh = new Mesh(geo, material(hex));
    if (pos) mesh.position.set(...pos);
    if (scale) mesh.scale.set(...scale);
    if (rot) mesh.rotation.set(...rot);
    parent.add(mesh);
    return mesh;
  };

  const kye = new Group();
  const head = new Group();
  head.position.set(0, 0.12, 0);
  kye.add(head);

  const C = PALETTE;
  // Skull and ears
  add(head, facet(new IcosahedronGeometry(1, 1), 0.035), C.skin, [0, 0, 0], [0.94, 1.06, 0.95]);
  add(head, facet(new IcosahedronGeometry(0.22, 0), 0.01), C.skin, [-0.9, 0, -0.02], [0.5, 1, 0.8]);
  add(head, facet(new IcosahedronGeometry(0.22, 0), 0.01), C.skin, [0.9, 0, -0.02], [0.5, 1, 0.8]);
  // Beard: a lower-front shell plus a chunky chin
  add(head, facet(new SphereGeometry(1, 9, 6, Math.PI / 2 - 1.5, 3.0, 1.72, Math.PI - 1.72), 0.03), C.beard, [0, -0.02, 0.02], [0.99, 1.12, 1.01]);
  add(head, facet(new IcosahedronGeometry(0.5, 0), 0.03), C.beard, [0, -0.86, 0.36], [1.3, 0.85, 1]);
  // Sideburns
  add(head, facet(new BoxGeometry(0.16, 0.5, 0.34), 0.02), C.beard, [-0.86, -0.2, 0.12], undefined, [0, 0.25, 0.08]);
  add(head, facet(new BoxGeometry(0.16, 0.5, 0.34), 0.02), C.beard, [0.86, -0.2, 0.12], undefined, [0, -0.25, -0.08]);
  // Face: moustache, grin, nose, eyes, brows
  add(head, facet(new IcosahedronGeometry(0.3, 0), 0.01), C.beardDark, [0, -0.3, 0.9], [1.55, 0.42, 0.55]);
  add(head, facet(new BoxGeometry(0.46, 0.1, 0.12)), C.teeth, [0, -0.46, 0.92], undefined, [0.15, 0, 0]);
  add(head, facet(new IcosahedronGeometry(0.17, 0), 0.01), C.skinShade, [0, -0.04, 1], [1, 1.1, 1.2]);
  add(head, facet(new IcosahedronGeometry(0.085, 0)), C.eye, [-0.32, 0.18, 0.86], [1, 1.25, 0.6]);
  add(head, facet(new IcosahedronGeometry(0.085, 0)), C.eye, [0.32, 0.18, 0.86], [1, 1.25, 0.6]);
  add(head, facet(new BoxGeometry(0.28, 0.06, 0.06)), C.beard, [-0.33, 0.36, 0.86], undefined, [0, 0.3, 0.12]);
  add(head, facet(new BoxGeometry(0.28, 0.06, 0.06)), C.beard, [0.33, 0.36, 0.86], undefined, [0, -0.3, -0.12]);

  kye.userData.head = head;
  return kye;
}
