/* Achievements. Each test reads one career (S); the last group reads everything ever finished on this device (T). */
{const D=S=>['GK','CB','FB','DM'].includes(S.pos),out=(S,h)=>D(S)?h.cs:h.goals,tot=S=>D(S)?S.totals.cs:S.totals.goals,real=S=>S.trophies.filter(x=>!x.p),won=(S,n)=>S.trophies.some(x=>n.test?n.test(x.n):x.n==n),aw=(S,r)=>S.awards.filter(a=>r.test(a.n)),lg=(S)=>S.hist.filter(h=>h.won.some(n=>G.isLg(n,h.lg))&&Object.values(G.DIV).some(d=>d.cc==h.cc&&d.n==h.lg&&d.tier==1)),L=(S,k)=>(S.log||[]).filter(x=>x[0]==k),duel=S=>{const w=S.hist.filter(h=>h.rv.ahead).length;return[w,S.hist.length-w]},end=S=>S.phase=='end',T5=['ENG','ESP','GER','ITA','FRA'],CONT=/^(Champions League|Copa Libertadores|Concacaf Champions Cup|A(FC|sian) Champions League|(CAF|African) Champions League)/;
const run=(S,k)=>{let n=0,m=0,p='';S.hist.forEach(h=>{const v=k(h);n=v&&v==p?n+1:v?1:0;p=v;m=Math.max(m,n)});return m};
globalThis.ACH=[
['First steps',[
['first','Off the mark','Score your first goal, or keep your first clean sheet',S=>tot(S)>0],
['silver','Something for the shelf','Win any trophy',S=>real(S).length>0],
['cap','The other shirt','Play for your country',S=>S.caps>0],
['abroad','Passport','Play in a second country',S=>new Set(S.hist.map(h=>h.cc)).size>1],
['star','The first name on the sheet','Be a star player for a season',S=>S.hist.some(h=>h.role=='Star player')],
['hero','Give me the ball','Win a final by choosing to win it yourself',S=>L(S,'f').some(x=>x[4]&&x[5]&&!/relegation/.test(x[2]))]]],
['Numbers',[
['thirty','Thirty','Score 30 goals in a season, or keep 20 clean sheets',S=>S.hist.some(h=>out(S,h)>=(D(S)?20:30))],
['boot','Golden','Win a Golden Boot, a Golden Glove, a Playmaker Award or Defender of the Year',S=>aw(S,/Golden (Boot|Glove)|Playmaker Award|Defender of the Year/).length>0],
['big','Three hundred','Score 300 goals in a career, or keep 200 clean sheets',S=>tot(S)>=(D(S)?200:300)],
['huge','Five hundred','Score 500 goals in a career, or keep 300 clean sheets',S=>tot(S)>=(D(S)?300:500)],
['give','Somebody had to pass it','Give 200 assists in a career',S=>S.totals.assists>=200],
['last','The last pass','Give 15 assists in one season',S=>S.hist.some(h=>h.assists>=15)],
['tenten','Ten and ten','Score 10 goals and give 10 assists in the same season',S=>S.hist.some(h=>h.goals>=10&&h.assists>=10)],
['games','Eight hundred Saturdays','Play 800 games',S=>S.totals.apps>=800],
['caps','A hundred times','Win 100 caps',S=>S.caps>=100],
['eight','Eight out of ten','Finish a season with a rating of 8.0 or more',S=>S.hist.some(h=>h.rating>=8&&h.share>.4)],
['bdor','The best on earth','Win the Ballon d’Or',S=>aw(S,/^Ballon d’Or$/).length>0]]],
['Silver',[
['top5','One of the big five','Win the league in England, Spain, Germany, Italy or France',S=>lg(S).some(h=>T5.includes(h.cc))],
['cont','Kings of the continent','Win your continent’s Champions League or the Libertadores',S=>real(S).some(x=>CONT.test(x.n))],
['night','Under the lights','Win a continental quarter-final you were not expected to win',S=>S.kowin>0],
['scouted','They were watching','Join a club that saw you play in a continental competition',S=>S.flags.euro!==undefined],
['world','The one everybody watches','Win the World Cup',S=>won(S,'World Cup')],
['nat','A summer to remember','Win the Euros, Copa América, Gold Cup, Asian Cup or Africa Cup',S=>won(S,/^(Euros|Copa América|Gold Cup|Asian Cup|Africa Cup of Nations)$/)],
['double','The double','Win the league and a cup in the same season',S=>S.hist.some(h=>h.won.some(n=>G.isLg(n,h.lg))&&h.won.some(n=>!G.isLg(n,h.lg)&&!/promotion|play-offs|World Cup|Euros|Copa América|Gold Cup|Asian Cup|Africa Cup/.test(n)))],
['bi','Bicampeón','Win both titles of the year in a league that has two, like Liga MX',S=>S.hist.some(h=>h.won.filter(n=>G.SPL.test(n)&&G.isLg(n,h.lg)).length>1)],
['three','Champion in three languages','Win the top league in three countries',S=>new Set(lg(S).map(h=>h.cc)).size>=3],
['ten','Ten medals','Win 10 trophies in a career',S=>real(S).length>=10],
['giant','Not one of the giants','Win the Champions League with a club rated under 84',S=>S.hist.some(h=>h.won.includes('Champions League')&&h.cs_<84)]]],
['The long way',[
['homegoals','Never left home','Finish with 300 goals or 200 clean sheets without leaving your country',S=>end(S)&&new Set(S.hist.map(h=>h.cc)).size==1&&tot(S)>=(D(S)?200:300)],
['oneclub','One shirt','Spend 15 seasons in a row at one club',S=>run(S,h=>h.club)>=15],
['round','Where it all began','Finish your career at your first club after playing abroad',S=>end(S)&&S.hist.length>1&&S.hist[S.hist.length-1].club==S.hist[0].club&&new Set(S.hist.map(h=>h.cc)).size>1],
['six','Six stamps','Play in six countries',S=>new Set(S.hist.map(h=>h.cc)).size>=6],
['back','The other knee','Miss half a season injured, then have a season rated 7.5 or more',S=>S.hist.some((h,i)=>h.missed>=.5&&S.hist.slice(i+1).some(k=>k.rating>=7.5&&k.share>.4))],
['mud','From the mud to the medal','Play at a small club at 23 or older, and later win a top-five league',S=>S.hist.some((h,i)=>h.age>=23&&h.lv<66&&S.hist.slice(i+1).some(k=>k.won.includes(k.lg)&&T5.includes(k.cc)&&Object.values(G.DIV).some(d=>d.cc==k.cc&&d.n==k.lg&&d.tier==1)))],
['late','No hurry','Reach your best level at 32 or later',S=>end(S)&&S.peakAge>=32],
['escape','Still here','Win a last-day match to avoid relegation',S=>L(S,'f').some(x=>x[4]&&/relegation/.test(x[2]))],
['climb','From the bottom','Start outside a top division and win a top-five league',S=>S.hist.length>0&&Object.values(G.DIV).some(d=>d.cc==S.hist[0].cc&&d.n==S.hist[0].lg&&d.tier>1)&&lg(S).some(h=>T5.includes(h.cc))],
['goodbye','The perfect goodbye','Score in your last match',S=>L(S,'l').some(x=>x[2]==0&&x[3])]]],
['People',[
['rival','The better one','Finish with more good seasons than your rival',S=>end(S)&&duel(S)[0]>duel(S)[1]],
['behind','From five down','Finish ahead of your rival after being five seasons behind',S=>{if(!end(S)||duel(S)[0]<=duel(S)[1])return false;let d=0;return S.hist.some(h=>(d+=h.rv.ahead?1:-1)<=-5)}],
['boss','Take me with you','Follow an old manager to his new club',S=>L(S,'m').length>0],
['same','Two of the same','Play a season at the same club as your rival',S=>S.hist.some(h=>!h.loan&&h.rv.club==h.club)],
['inface','Shake my hand','Beat your rival in a final',S=>(S.rival.fin||[0])[0]>0],
['friends','Friends, in the end','Finish your career as close friends with your rival',S=>end(S)&&(S.rival.f||0)>=4],
['family','Full house','Finish with a partner and two children',S=>end(S)&&S.partner&&S.kids>=2],
['captain','The armband','Captain your country',S=>S.flags.icap!==undefined],
['rich','More than enough','Finish with £100M in the bank',S=>end(S)&&S.bank>=1e8]]],
['More than one life',[
['s','A stand of your own','Finish with grade S',S=>end(S)&&S.final.grade=='S'],
['small','The hard way','Finish with grade A or S without ever playing in a top-five league country',S=>end(S)&&/[AS]/.test(S.final.grade)&&!S.hist.some(h=>T5.includes(h.cc))],
['five','Again','Finish five careers',(S,T)=>T.n>=5],
['shirts','Every shirt','Finish a career in all eight positions',(S,T)=>new Set(T.pos).size>=8],
['conts','Five kinds of rain','Finish careers that started on all five continents',(S,T)=>new Set(T.cont).size>=5],
['tales','The library','Collect 10 of the 17 kinds of career story',(S,T)=>new Set(T.tale).size>=10]]]];
globalThis.achCheck=(S,A)=>{A.done??={};A.T??={n:0,pos:[],cont:[],tale:[]};if(S.phase=='end'&&!S.counted){S.counted=1;A.T.n++;A.T.pos.push(S.pos);A.T.cont.push(WORLD[S.start].c);const t=STORY(S);if(t)A.T.tale.push(t.key);for(const k of['pos','cont','tale'])A.T[k]=[...new Set(A.T[k])]}
 const out=[];for(const[,l]of ACH)for(const[id,t,d,f]of l)if(!A.done[id]){let ok=false;try{ok=f(S,A.T)}catch(e){}if(ok){A.done[id]=S.name;out.push([t,d])}}return out};}
