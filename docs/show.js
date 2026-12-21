const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const film=q('#film'),chapter=all('[data-time]')
let pending=null
film.addEventListener('loadedmetadata',()=>{if(pending!==null){film.currentTime=pending;pending=null}})
function play(t){
 q('#status').textContent=''
 q('#poster').hidden=true
 if(t!=null){if(film.readyState>=1)film.currentTime=t;else pending=t}
 film.scrollIntoView({block:'center'})
 film.play().catch(()=>{q('#status').textContent='请点击播放器继续，或使用下方的「下载视频」观看。'})
}
q('#play').onclick=q('#poster').onclick=()=>play()
for(const b of chapter)b.onclick=()=>play(+b.dataset.time)
q('[data-jump]').onclick=e=>play(+e.currentTarget.dataset.jump)
film.ontimeupdate=()=>{
 const current=chapter.filter(b=>+b.dataset.time<=film.currentTime).pop()
 for(const b of chapter)b.classList.toggle('active',current===b)
 if(current)q('#playing').textContent=current.firstChild.textContent+'　'+current.lastChild.textContent
}
const flow=[
 ['资料与待办','intake','这次就诊，还缺哪些信息？','左侧填写本次资料，右侧列出待核对的项目。林女士平时没有规律运动，医生先从日常活动问起。',4.87],
 ['运动前筛查','screen','平地步行能坚持多久？','本例选择“平地步行 5 至不足 15 分钟”。医生一并核对近期警示症状和运动史，选择维持目标和轻强度。',13.63],
 ['首周候选','candidate','先看建议带来哪些变化','点击「自动生成」后，每周有氧 15 分钟、抗阻 2 天出现在预览中。这个阶段仍然待医生采用。',24.23],
 ['比较抗阻动作','strength','两组动作，哪组更适合她？','首选组合是坐姿抬腿和墙壁俯卧撑。也可以把第一个动作换成侧卧抬腿，再核对动作限制与耐受。',34.57],
 ['医生采用','accept','把核对过的内容放入草稿','医生查看强度、负荷、复评和停止条件，再点击「采用到处方草稿」。还可以继续修改。',38.93],
 ['修改运动量','plan','每次 6 分钟，每周 3 次','这张草稿里，慢步行已改成每次 6 分钟。每周有氧合计更新为 18 分钟，下方保留两项抗阻动作和示意图。',43.23],
 ['安排训练日','week','约定周频率，日期可以自定','三次步行都保留“自定”，患者可以按生活节奏安排。医生也能逐次指定星期，抗阻训练日单独选择。',55.1],
 ['进阶与复评','review','下一次复诊，提前约好看什么','本例约定两周后复评。把活动耐受、恢复情况、调整条件和需要留意的症状写进本次安排。',61.07],
 ['随访趋势','trend','把历次记录放到一起看','四次虚构随访记录并排展示体重、BMI、体脂率和处方有氧时长。缺失项保留空缺，处方时长和实际执行情况分别核对。',68.57]
]
let index=0
const dialog=q('dialog')
function enlarge(image){
 q('dialog strong').textContent=image.alt
 const big=q('dialog img')
 big.src=image.src;big.alt=image.alt
 big.style.width=image.naturalWidth<1000?'min(100%, 680px)':''
 dialog.showModal();dialog.scrollTo(0,0)
}
q('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
for(const b of all('#full,.trend,.dosepic'))b.onclick=()=>enlarge(b.querySelector('img'))
q('#zoom').onclick=()=>enlarge(q('#photo'))
flow.forEach(([label],i)=>{
 const b=document.createElement('button')
 b.innerHTML='<b>'+String(i+1).padStart(2,'0')+'</b>'+label
 b.onclick=()=>step(i);q('.steps').append(b)
})
function step(i){
 index=i
 const [label,file,title,desc]=flow[i]
 const photo=q('#photo');photo.src='media/'+file+'.webp';photo.alt=label+' · 虚构病例'
 q('#action').textContent=title;q('#detail').textContent=desc
 q('#counter').textContent=(i+1)+' / '+flow.length+'　'+label
 q('#prev').disabled=!i;q('#next').disabled=i===flow.length-1
 all('.steps button').forEach((b,j)=>{b.setAttribute('aria-pressed',i===j);if(i===j&&innerWidth<=840)q('.steps').scrollLeft=b.offsetLeft-q('.steps').offsetLeft-20})
}
step(0)
q('#prev').onclick=()=>step(index-1)
q('#next').onclick=()=>step(index+1)
q('#watch').onclick=()=>play(flow[index][4])
for(const b of all('[data-dose]'))b.onclick=()=>{
 const after=b.dataset.dose==='1'
 all('[data-dose]').forEach(x=>x.setAttribute('aria-pressed',x===b))
 q('#minutes').textContent=after?'6':'5';q('#sum').textContent=after?'18':'15'
 const image=q('.dosepic img');image.src='media/'+(after?'adjust':'original')+'.webp'
 image.alt=(after?'调整后':'调整前')+'的慢步行剂量表'
}
