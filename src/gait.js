// How an animal steps: how long one stride lasts, how long each foot stays down, in which order they land and how far they reach.
// From films of its own kind where there are any; otherwise from its weight, by the line through all of them ≈.
import D from './data/walk.json';
import { stride } from './data/sums.js';
export const FW = D.fit,
  G = 9.80665,
  own = Object.fromEntries(D.a.map(a => [a.n, a]));
// s: a kind; M: what it weighs now, in kg. A copy takes longer: its leg is longer as the cube root of its weight, and its time goes with the root of that
export function gaitOf(s, M) {
  if (s.TA) return twoLegs(s, M);
  const a = own[s.n],
    m = a ? a.M : s.M || M,
    grown = Math.cbrt(M / m),
    L = (a ? a.L : FW.leg[0] * m ** FW.leg[1]) * grown,
    T = (a ? a.T : FW.rule[0] * m ** FW.rule[1]) * Math.sqrt(grown),
    d = a ? a.d : FW.d[0],
    // the speed of a walk when nobody hurries, measured on other films ≈
    v = Math.sqrt(FW.fr[0] * m ** FW.fr[1] * G * L);
  return {
    T,
    d,
    own: !!a,
    // half the way that a foot goes on the ground, in lengths of its leg
    A: Math.max(0.2, Math.min(0.42, (v * T * d) / L / 2)),
    // after the hind foot lands the fore foot of the same side, a quarter of a stride later; in monkeys and apes that of the other side ≈
    lag: s.ord === 'Primates' ? 0.75 : 0.25,
  };
}
// A bird on its two legs, one half a stride behind the other; only if somebody saw its family walk: many small ones hop, and nobody timed them
const FB = FW.bird,
  seenToWalk = new Set(FB.fams);
export const goes = s => seenToWalk.has(s.fam);
function twoLegs(s, M) {
  const a = own[s.n],
    m = a ? a.M : s.M,
    grown = Math.cbrt(M / m),
    L = (a ? a.L : FB.leg[0] * s.TA ** FB.leg[1] * s.M ** FB.leg[2]) * grown,
    d = a ? a.d : FB.d[0],
    // by the line of the birds: the swing of its leg, hurried as the middle bird does
    T = a ? a.T * Math.sqrt(grown) : stride({ L, g: G, share: FB.share, q: FB.q[0], d })[4];
  return { T, d, own: !!a, A: 0.4, lag: 0.5 };
}
// where one foot is: how far behind its place under the body, and how high, both for a reach of 1. u: how much of its stride has gone since it landed
export function foot(u, d) {
  u -= Math.floor(u);
  if (u < d) return [-1 + (2 * u) / d, 0];
  const s = (u - d) / (1 - d),
    // it leaves the ground and comes back to it at the speed of the ground
    m = (2 * (1 - d)) / d,
    h = s * s * (3 - 2 * s);
  return [1 - 2 * h + m * (s * (1 - s) * (1 - s) - s * s * (1 - s)), LIFT * Math.sin(Math.PI * s) ** 1.5];
}
export const LIFT = 0.34;
// the same in the drawing's own language; gait: how much of the stride has gone, how long a foot is down, its reach, how much later the fore foot lands
export const STEP = `
vec2 foot(float u){u=fract(u);float D=gait.y;if(u<D)return gait.z*vec2(-1.+2.*u/D,0.);float s=(u-D)/(1.-D),m=2.*(1.-D)/D,h=s*s*(3.-2.*s);return gait.z*vec2(1.-2.*h+m*(s*(1.-s)*(1.-s)-s*s*(1.-s)),${LIFT}*pow(sin(3.14159*s),1.5));}
// a point of a leg that has stepped, brought back to where it is when the animal stands; u: 0 at its root, 1 at its foot
vec2 unstep(vec2 p,vec2 f,float u){u=clamp(u,0.,1.2);return p-vec2(f.x*u-3.4*f.y*u*max(0.,1.-u),f.y*u*u);}`;
