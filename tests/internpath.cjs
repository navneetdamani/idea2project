const assert=require('node:assert/strict'),fs=require('node:fs');
(async()=>{
 const source=fs.readFileSync('applications/internpath/data.js','utf8');
 const {opportunities,interests,rankOpportunities,scoreOpportunity,filterOpportunities}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
 assert.equal(opportunities.length,16);assert.equal(new Set(opportunities.map(o=>o.id)).size,16);
 for(const o of opportunities){assert(o.sample);assert.equal(o.applicationUrl,null);assert.equal(o.eligibleGrades,null);}
 const tech={grade:'10th grade',interests:[interests[1]],skills:['Coding & Technology','Problem-solving'],types:['Internship'],format:'Remote',compensation:'Paid',experience:'This would be my first experience',location:'Remote opportunities'};
 const health={...tech,interests:[interests[3]],skills:['Communication','Research'],types:['Career exploration'],format:'In-person',compensation:'Unpaid',location:'Near me / my local area',city:'Houston'};
 assert.equal(rankOpportunities(tech)[0].opportunity.category,'Technology');assert.equal(rankOpportunities(health)[0].opportunity.category,'Healthcare');assert.notDeepEqual(rankOpportunities(tech).map(x=>x.score),rankOpportunities(health).map(x=>x.score));
 for(const profile of [tech,health,{grade:'9th grade',interests:[interests.at(-1)],skills:['I want to learn new skills'],types:['Any type of experience'],format:'No preference',compensation:'No preference',location:'Anywhere',experience:'This would be my first experience'}]){const ranked=rankOpportunities(profile);assert.equal(ranked.length,16);assert(ranked.every(x=>x.score>=0&&x.score<=100&&x.reasons.length));assert(ranked.every((x,i)=>i===0||ranked[i-1].score>=x.score));assert(new Set(ranked.slice(0,6).map(x=>x.opportunity.category)).size>=3);}
 const one=scoreOpportunity(opportunities[1],tech);const multi=scoreOpportunity(opportunities[1],{...tech,interests:[interests[1],interests[2],interests[3]]});assert.equal(one.score,multi.score);
 const unknown=scoreOpportunity(opportunities[1],{...tech,grade:'9th grade'});assert(unknown.eligible);
 assert(!scoreOpportunity({...opportunities[1],eligibleGrades:['12th grade']},tech).eligible);
 assert.equal(filterOpportunities(opportunities,{category:'Technology',format:'Remote',compensation:'Paid'}).length,2);
 assert.equal(filterOpportunities(opportunities,{category:'Technology',format:'Remote',compensation:'Paid',search:'website'}).length,1);
 for(const key of ['category','format','type','compensation','experience'])for(const value of new Set(opportunities.map(o=>o[key]))){const out=filterOpportunities(opportunities,{[key]:value});assert(out.length);assert(out.every(o=>o[key]===value));}
 assert.equal(filterOpportunities(opportunities,{search:'no-result-xyz'}).length,0);
 assert.equal(filterOpportunities(opportunities,{search:'Data analysis'}).length,4);
 console.log('PASS: 16 sample listings, profile-sensitive sorted scores, transparent reasons, exploration diversity, multi-interest fairness, verified eligibility, search and all filter values');
})().catch(e=>{console.error(e);process.exitCode=1});
