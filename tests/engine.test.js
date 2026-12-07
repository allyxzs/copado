import test from 'node:test';
import assert from 'node:assert/strict';
import {createTournament,setResult,standings,champion} from '../engine.js';
import {exportBackup,importBackup} from '../backup.js';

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
test('ida e volta inverte mandos e mantém rodadas únicas',()=>{
  const t=createTournament('Liga','league',['A','B','C','D','E'],2,true);
  assert.equal(t.games.length,20);
  assert.equal(new Set(t.games.map(g=>g.id)).size,20);
  const first=t.games[0],returnGame=t.games.find(g=>g.id===first.id+'-return');
  assert.equal(returnGame.home,first.away);
  assert.equal(returnGame.away,first.home);
  assert.equal(returnGame.round,first.round+5);
  const groups=createTournament('Grupos','groups',['A','B','C','D'],2,true);
  assert.equal(groups.games.length,4);
  assert.throws(()=>createTournament('Grupos','groups',['A','B','C','D'],2.5),/grupo/);
});
test('backup restaura placares e progressão de mata-mata',()=>{
  const league=createTournament('Liga','league',['A','B','C'],2,true);
  setResult(league,league.games[0].id,3,1);
  const cup=createTournament('Copa','knockout',['A','B','C','D']);
  setResult(cup,'K-0-0',2,0);
  setResult(cup,'K-0-1',1,1,'away');
  setResult(cup,'K-1-0',3,2);
  const restored=importBackup(exportBackup([league,cup]));
  assert.equal(restored[0].id,league.id);
  assert.equal(restored[0].games[0].homeScore,3);
  assert.equal(restored[0].games.length,6);
  assert.equal(champion(restored[1]),champion(cup));
  assert.throws(()=>importBackup('{broken'),/Arquivo inválido/);
  const tampered=JSON.parse(exportBackup([cup]));
  tampered.tournaments[0].rounds[0][0].home='Intruso';
  assert.throws(()=>importBackup(JSON.stringify(tampered)),/Arquivo inválido/);
});
