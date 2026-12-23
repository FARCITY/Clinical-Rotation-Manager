function assign(rows,limits){
  unique(rows,'student_id');
  unique(rows,'priority');
  const available=new Map();
  for(const [k,n] of limits){
    check(k&&!available.has(k)&&Number.isSafeInteger(num(n)),'基地名称重复或人数无效');
    available.set(k,+n);
  }
  const list=rows.map(r=>{
    const rank=num(r.priority,1);
    check(Number.isSafeInteger(rank)&&String(rank)===String(r.priority),'顺位必须是无前导零的正整数');
    const choices=[r.choice1,r.choice2,r.choice3];
    check(choices[0]&&(choices[1]||!choices[2]),'志愿须从第一项连续填写');
    const prefs=choices.filter(Boolean);
    check(prefs.every(x=>available.has(x))&&new Set(prefs).size===prefs.length,'存在重复志愿或未知基地');
    return {id:r.student_id,rank,prefs};
  }).sort((a,b)=>a.rank-b.rank);
  return list.map(r=>{
    const i=r.prefs.findIndex(k=>available.get(k)>0),site=i<0?'待协调':r.prefs[i];
    if(i>=0)available.set(site,available.get(site)-1);
    return {student_id:r.id,priority:r.rank,site,choice:i<0?'':i+1,review:i<0?'所填基地均已满':i===0?'第一志愿':'更高志愿已满'};
  });
}
function render(rows){
  const limits=$('limits').value.split(/[,，]/).map(s=>{
    const t=s.trim().split(/[:：]/).map(x=>x.trim());check(t.length===2,'名额格式示例 A:3, B:2');return t;
  });
  const a=assign(rows,limits),un=count(a,r=>!r.choice);
  return {rows:a,html:cards([['已分配',a.length-un],['第一志愿比例',percent(count(a,r=>r.choice===1),a.length)],['待协调',un]])+
    '<div class="pair">'+panel('基地使用情况',table(['基地','容量','已分配','剩余'],limits.map(([k,n])=>{
      const used=count(a,r=>r.site===k&&r.choice);return [k,n,used,n-used];
    })))+panel('志愿命中分布',bars([1,2,3].map(i=>['志愿 '+i,count(a,r=>r.choice===i)]).concat([['待协调',un]])))+'</div>'+
    panel('模拟分配清单',table(['学员代号','顺位','分配基地','命中志愿','说明'],a.map(r=>Object.values(r))))};
}

