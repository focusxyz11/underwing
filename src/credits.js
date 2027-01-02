// Whose work this is. The page reads CREDITS.md, so the list has one home and the two cannot differ.
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
// the few signs that CREDITS.md uses, as HTML; the names of files are for people who read the source,
// and the texts in licenses/ lie beside the page
const line = (s, repo) =>
  esc(s.replace(/ \([^()]*`[^`]+`\)| \(the same file\)|, in `[^`]+`/g, ''))
    .replace(
      /\[([^\]]+)\]\(([^)]+)\)/g,
      (m, t, u) => `<a href="${/^https:/.test(u) ? u : /^licenses/.test(u) ? u.slice(9) : `${repo}/blob/main/${u}`}">${t}</a>`,
    )
    .trim();
export function credits(md, repo) {
  const cells = l => l.split('|').slice(1, -1),
    [, , ...rows] = md.split('\n').filter(l => l.startsWith('|'));
  return {
    lead: md.split('\n\n')[1],
    rows: rows.map(l => cells(l).map(c => line(c, repo))),
    notes: [...md.matchAll(/^\*\*(.+?)\.\*\* (.+)$/gm)].map(m => [m[1], line(m[2], repo)]),
  };
}
// what stands beside a row: the first word of it says which drawing
const FACE = {
  Trees: 'trees',
  Tree: 'trees',
  Birds: 'birds',
  Bird: 'birds',
  Animals: 'animals',
  Mammal: 'animals',
  Mammals: 'shakers/dog',
  Plants: 'bumps/lotus',
  Other: 'hairs/gecko',
  Coastlines: 'suckers/octopus',
  Bodies: 'bumps/mako',
  Water: 'reach/lily',
  Fig: 'reach/fig',
  Fires: 'burn/mus-musculus',
  Hearts: 'beat/elephas-maximus',
  Pulse: 'beat/columba-livia',
  Breaths: 'breath/tursiops-truncatus',
  Chests: 'breath/struthio-camelus',
  Blood: 'one/homo-sapiens',
  Dives: 'dive/leptonychotes-weddellii',
  Nights: 'sleep/bradypus-variegatus',
  Eyes: 'see/felis-catus',
  Ears: 'hear/mus-musculus',
  Noses: 'smell/mus-musculus',
  Walks: 'walk/giraffa-camelopardalis',
  Hind: 'walk/equus-quagga',
  Insects: 'see/apis-mellifera',
  Limbs: 'burn/canis-lupus',
  Tails: 'burn/dipodomys-ordii',
  English: 'burn/camelus-dromedarius',
  Freshwater: 'fish/perca-fluviatilis',
  Bacteria: 'small/escherichia-coli',
  Eggs: 'small/schistocerca-gregaria',
  Spores: 'small/coprinus-comatus',
};
export const faceFor = what => FACE[what.split(/[ :]/)[0]];
export function creditsPage({ ink, blue, crumbs, face, md, repo }) {
  const c = credits(md, repo);
  ink.innerHTML =
    crumbs(['The book', '#'], ['Whose work this is']) +
    `<section class="pvl crd"><h1>Whose work this is</h1><p class="lead">${c.lead}</p><ol>${c.rows
      .map(([what, from, terms]) => `<li><span class="fc">${face([faceFor(what)])}</span><p><b>${what}</b>${from}<i>${terms}</i></p></li>`)
      .join('')}</ol></section>`;
  blue.innerHTML = `<section class="crn">${c.notes.map(([h, p]) => `<div><h3>${h}</h3><p>${p}</p></div>`).join('')}</section>`;
}
