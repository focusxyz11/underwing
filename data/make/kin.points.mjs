// The points behind each bar of "how much of the climb do real ones take back?", for kin.py
import { load } from '../../tools/run.mjs';
const { GROUPS } = await load('src/laws/bigger.js');
console.log(JSON.stringify(Object.fromEntries(GROUPS.filter(g => g.points).map(g => [g.id, g.points()]))));
