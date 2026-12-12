
function r108BroadcastResult(){
 const root=$('najdiResult');root.querySelector('.r108-final')?.remove();if(!r108Active())return;
 const panel=root.querySelector('.najdi-result-panel'),g=r81Match(),wrap=cupEl('section','r108-final'),bar=cupEl('div','r108-final-bar');
 for(const [side,id,name,score] of [['one',g.a,team1,score1],['two',g.b,team2,score2]]){
 const tile=cupEl('div','r108-final-team '+side);tile.append(r81Badge(id,'r108-final-badge'),cupEl('span','r108-final-name',cup.logos?.[id]||name),cupEl('strong','r108-final-score',String(score)));bar.append(tile);
 const list=cupEl('div','r108-final-goals '+side);const roster=r108Roster(side);const goals=matchStats[side].filter(a=>Number(a.pts)>0);for(const a of goals){const name=roster[a.player108]||'غير منسوب';const sec=a.goalSecond;const time=Number.isFinite(sec)?'د'+Math.max(1,Math.ceil(sec/60)):'وقت غير محفوظ';const line=cupEl('div','r108-final-goal');line.append(cupEl('span','',name),cupEl('b','',time));list.append(line);}if(!goals.length)list.append(cupEl('span','r108-final-empty','لا إجابات صحيحة مسجلة'));wrap.append(list);
 }
 const center=cupEl('div','r108-final-center');const logo=cupEl('div','r108-final-logo');logo.style.backgroundImage=getComputedStyle($('centerLogo106')).backgroundImage;center.append(logo,cupEl('strong','','نهاية المباراة'),cupEl('span','',formatGameTimer(Math.max(0,Math.floor((matchStats.ended-matchStats.started)/1000)))));bar.insertBefore(center,bar.lastChild);wrap.prepend(bar);panel.insertBefore(wrap,$('resultMessage'));
}
