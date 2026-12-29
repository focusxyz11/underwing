"""How insects are built: data/insects.csv to src/data/insect.json. Run: python data/make/insect.py

data/insects.csv is written by hand from single numbers in papers, one row for each kind, in mg and mm. Where both sexes were
measured it holds the middle of the two; where only a smallest and a largest were given, the middle of those.
  Powney 2014               the dragonflies, 16 of each kind (CC0). Body length: the middle of the range given there
  Kaźmierczak 2023          cockroaches, 50 of each sex
  Aibekova 2023             ants, their three pairs of legs
  Ristroph 2013             bees and flies: weight, length, wing, from many papers. Its honey bee is left out: 15.9 mm long, where 3,200 bees were 13.2
  the others                one or two kinds each; a leg may be measured without its last joint, as the paper did

Left out, for their tables cannot be had without a login: 133 flies with the outline of each wing (Le Roy 2026, 10.5061/dryad.gxd25480s,
CC0) and 65 insects seen by radar (Drake 2024, 10.5061/dryad.jm63xsjjn). They would replace most of the guesses in src/insects.js."""
import csv, json
C = 'M L W hw pl pw F f H h l1 l2 l3 an sn'.split()
out = []
for r in csv.reader(open('data/insects.csv', encoding='utf-8')):
    if r[0] == 'name': continue
    o = dict(n=r[0], fam=r[1], ord=r[2], **{k: float(x) for k, x in zip(C, r[3:18]) if x}, by=r[19].split('; '))
    if r[18]: o['N'] = int(r[18])
    assert o['L'] > 0 and all(v > 0 for k, v in o.items() if k in C), r
    out.append(o)
assert len({o['n'] for o in out}) == len(out)
json.dump(out, open('src/data/insect.json', 'w'), separators=(',', ':'), ensure_ascii=False); open('src/data/insect.json', 'a').write('\n')
print(len(out), 'kinds;', sum(len([k for k in o if k in C]) for o in out), 'sizes')
