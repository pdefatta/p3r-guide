// Persona 3 Reload two-persona fusion rules.
// Different arcana: chart gives the arcana, average level rounded up picks the persona.
// Same arcana: highest persona at or below average + 1, never one of the two used.
// A special recipe always wins, and a persona can't be fused into itself.
function makeFusion(personas,special,chart,dlc){
  const by={},pool=personas.filter(p=>dlc||!p[10]);
  for(const p of pool)by[p[0]]=p;
  const table={};chart.races.forEach(r=>table[r]={});
  chart.table.forEach((row,i)=>row.forEach((r,j)=>{if(r!=='-'){table[chart.races[i]][chart.races[j]]=r;table[chart.races[j]][chart.races[i]]=r}}));
  const results={};chart.races.forEach(r=>results[r]=pool.filter(p=>p[1]===r&&!special[p[0]]).sort((a,b)=>a[2]-b[2]));
  const pairs={};for(const[n,ing]of Object.entries(special))if(ing.length===2&&by[n])pairs[ing.slice().sort().join('+')]=n;
  function fuse(a,b){
    const A=by[a],B=by[b];if(!A||!B||a===b)return null;
    const s=pairs[[a,b].sort().join('+')];if(s)return by[s];
    if(A[1]===B[1]){
      const c=results[A[1]].filter(p=>p[0]!==a&&p[0]!==b&&2*p[2]<=A[2]+B[2]+2);
      return c[c.length-1]||null;
    }
    const race=table[A[1]][B[1]];if(!race)return null;
    const list=results[race];if(!list.length)return null;
    let i=list.findIndex(p=>2*p[2]-1>=A[2]+B[2]);if(i<0)i=list.length-1;
    while(list[i]&&(list[i][0]===a||list[i][0]===b))i++;
    return list[i]||null;
  }
  let rev=null;
  function index(){rev={};for(let i=0;i<pool.length;i++)for(let j=i+1;j<pool.length;j++){const r=fuse(pool[i][0],pool[j][0]);if(r)(rev[r[0]]=rev[r[0]]||[]).push([pool[i],pool[j]])}}
  return{by,pool,fuse,recipes(n){if(special[n]&&special[n].length>2)return[];if(!rev)index();return rev[n]||[]}};
}
if(typeof module!=='undefined')module.exports=makeFusion;
