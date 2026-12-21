import type { Plugin } from 'vite';

/**
 * three.js ships shader text for every material and feature it has. This game draws with MeshStandardMaterial and
 * MeshBasicMaterial: vertex colours, fog, one shadow map. The rest can never be compiled, so the production build
 * leaves it out: about 12 kB gzipped, which is what the Kannada tables need. The dev server and the tests run three.js
 * untouched; a test keeps src/ away from the features cut here.
 */
export const OFF = /^(?:USE_(?:ALPHAHASH|ALPHAMAP|ALPHATEST|ANISOTROPY|AOMAP|BATCHING|BUMPMAP|CLEARCOAT|COLOR_ALPHA|DIFFUSE_ROUGHNESS|DISPERSION|DISPLACEMENTMAP|EMISSIVEMAP|ENVMAP|GRADIENTMAP|IRIDESCENCE|INSTANCING_MORPH|LIGHTMAP|LOGARITHMIC_DEPTH_BUFFER|MATCAP|METALNESSMAP|MORPH|NORMALMAP|RETROREFLECTION|REVERSED_DEPTH_BUFFER|ROUGHNESSMAP|SHEEN|SKINNING|SPECULAR|TANGENT|THICKNESSMAP|TRANSMISSION)|(?:PHYSICAL|DITHERING|DECODE_VIDEO_TEXTURE|IOR|ALPHA_TO_COVERAGE|PREMULTIPLIED_ALPHA)$)/;
const ZERO_IF = /^#if\s+NUM_(?:SPOT_LIGHT\w*|RECT_AREA_LIGHTS|CLIPPING_PLANES|POINT_LIGHT_SHADOWS)\s*>\s*0\s*$/;
const UNUSED_SHADERS = /^\t(background|backgroundCube|cube|distance|equirect|linedashed|meshlambert|meshmatcap|meshnormal|meshphong|meshtoon|points|shadow|sprite)_(vert|frag): .+?(?=,?$)/gm;

/** Answers every #ifdef and #ifndef about a feature that is off. Everything else stays line for line. */
export function cutShader(glsl: string): string {
  const out: string[] = [];
  /** open conditions, innermost last: is this branch kept, and did we answer the condition ourselves? */
  const open: { keep: boolean; ours: boolean }[] = [];
  for (const raw of glsl.split('\n')) {
    const line = raw.trim();
    const kept = open.every((o) => o.keep);
    const [, not, name] = line.match(/^#if(n?)def\s+(\w+)/) ?? [];
    if (line.startsWith('#if')) {
      const zero = ZERO_IF.test(line);
      const ours = zero || (name !== undefined && OFF.test(name));
      open.push({ keep: !ours || (!zero && not === 'n'), ours });
      if (ours || !kept) continue;
    } else if (line.startsWith('#el') && open.at(-1)!.ours) {
      const top = open.at(-1)!;
      const elif = line.startsWith('#elif');
      if (elif && top.keep) throw new Error(`cutShader: ${line} after an answered #ifndef`);
      top.keep = !top.keep;
      if (!elif) continue;
      top.ours = false; // what was the second question is now the first
      if (open.every((o) => o.keep)) out.push(line.replace('#elif', '#if'));
      continue;
    } else if (line.startsWith('#endif') && open.pop()!.ours) continue;
    if (kept && line) out.push(line);
  }
  if (open.length) throw new Error('cutShader: unbalanced #if');
  return out.join('\n');
}

export function leanThree(): Plugin {
  return {
    name: 'lean-three',
    apply: 'build',
    transform(code, id) {
      if (!id.endsWith('/three/build/three.module.js')) return null;
      let shaders = 0, texts = 0;
      const lean = code
        .replace(UNUSED_SHADERS, (_, name, kind) => (shaders++, `\t${name}_${kind}: ''`))
        .replace(/^(var|const) ([\w$]+) = ("(?:[^"\\]|\\.)*\\n(?:[^"\\]|\\.)*");$/gm, (_, kw, name, text) => (texts++, `${kw} ${name} = ${JSON.stringify(cutShader(JSON.parse(text)))};`));
      if (shaders !== 28 || texts < 100) this.error(`three.js has changed its shader text (${shaders}, ${texts}): check tools/leanThree.ts`);
      return { code: lean, map: null };
    },
  };
}
