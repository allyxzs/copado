import {createTournament,setResult} from './engine.js';

const error=()=>new Error('Arquivo inválido ou incompatível com o Copado.');

export function exportBackup(tournaments){return JSON.stringify({copadoBackup:1,exportedAt:new Date().toISOString(),tournaments},null,2);}

export function importBackup(json){
  let data;try{data=JSON.parse(json);}catch{throw error();}
  if(data?.copadoBackup!==1||!Array.isArray(data.tournaments)||data.tournaments.length>50)throw error();
  const ids=new Set();
  return data.tournaments.map(source=>{
    if(!source||typeof source.id!=='string'||source.id.length>100||ids.has(source.id)||!Array.isArray(source.teams)||typeof source.name!=='string'||typeof source.returnLeg!=='boolean'&&source.returnLeg!==undefined)throw error();
    ids.add(source.id);
    let tournament;
    try{
      tournament=createTournament(source.name,source.format,source.teams,source.format==='groups'?source.groups?.length:2,source.returnLeg||false);
      const original=source.format==='knockout'?source.rounds?.flat():source.games;
      const generated=source.format==='knockout'?tournament.rounds.flat():tournament.games;
      if(!Array.isArray(original)||original.length!==generated.length||new Set(original.map(g=>g?.id)).size!==generated.length)throw error();
      for(const game of original){
        const current=generated.find(g=>g.id===game.id);
        if(!current||game.home!==current.home||game.away!==current.away)throw error();
        if(game.homeScore===null&&game.awayScore===null)continue;
        setResult(tournament,game.id,game.homeScore,game.awayScore,game.penaltyWinner||null);
      }
      tournament.id=source.id;
      if(typeof source.createdAt==='string'&&!Number.isNaN(Date.parse(source.createdAt)))tournament.createdAt=source.createdAt;
      return tournament;
    }catch{throw error();}
  });
}
