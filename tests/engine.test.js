import test from 'node:test';
import assert from 'node:assert/strict';
import {createTournament,setResult,standings,champion} from '../engine.js';

test('pontos corridos gera cada confronto uma vez, mesmo com folga',()=>{
  const t=createTournament('Liga','league',['A','B','C','D','E']);
  assert.equal(t.games.length,10);
  assert.equal(new Set(t.games.map(g=>[g.home,g.away].sort().join('-'))).size,10);
});
test('desempate usa pontos, vitórias, saldo e gols pró',()=>{
  const rows=standings(['A','B','C'],[
    {home:'A',away:'B',homeScore:2,awayScore:1},
    {home:'C',away:'B',homeScore:1,awayScore:0},
  ]);
  assert.equal(rows[0].name,'A');assert.equal(rows[0].p,3);
  assert.equal(rows[1].p,3);assert.equal(rows[2].p,0);
});
test('grupos separam equipes e partidas',()=>{
  const t=createTournament('Copa','groups',['A','B','C','D','E','F'],2);
  assert.equal(t.groups.length,2);assert.equal(t.games.length,6);
  assert.ok(t.games.every(g=>g.group));
});
test('mata-mata concede folgas e exige vencedor no empate',()=>{
  const t=createTournament('Copa','knockout',['A','B','C','D','E','F']);
  assert.equal(t.rounds[0].length,4);assert.equal(t.rounds[1][0].home,'A');
  assert.throws(()=>setResult(t,'K-0-2',1,1),/pênaltis/);
  setResult(t,'K-0-2',1,1,'away');
  setResult(t,'K-0-3',2,0);
  assert.ok(t.rounds[1][1].home);
  assert.equal(champion(t),null);
});
