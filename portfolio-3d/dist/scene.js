(() => {
  const canvas=document.querySelector('#scene'), ctx=canvas.getContext('2d');
  if (!ctx) return;
  const panel=canvas.closest('figure'), button=document.querySelector('#motion'), motion=matchMedia('(prefers-reduced-motion: reduce)');
  const edge=[], corners=[]; let w=0,h=0,time=0,frame=0,last=0,paused=motion.matches,visible=true,px=0,py=0,dx=0,dy=0;
  for(const x of [-1,1]) for(const y of [-1,1]) for(const z of [-1,1])corners.push([x,y,z]);
  for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)if(corners[i].filter((v,k)=>v!==corners[j][k]).length===1)edge.push([i,j]);
  const faces=[[0,1,3,2],[4,6,7,5],[0,4,5,1],[2,3,7,6],[0,2,6,4],[1,5,7,3]];
  const particles=Array.from({length:46},(_,i)=>[i*2.39996,1.55+(i%7)*.09,((i*17)%39)/19.5-1]);
  function draw(){
    ctx.clearRect(0,0,w,h);
    const a=time*.32+dx+.47,b=dy+.42,m=Math.min(w,h), scale=m*.226;
    const ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);
    const proj=([x,y,z])=>{const X=x*ca+z*sa,Z=-x*sa+z*ca,Y=y*cb-Z*sb,D=y*sb+Z*cb,f=4.6/(4.6-D);return [w*.5+X*f*scale,h*.46+Y*f*scale,D]};
    const path=points=>{ctx.beginPath();for(let i=0;i<points.length;i++)ctx[i?'lineTo':'moveTo'](points[i][0],points[i][1]);};
    for(let ring=0;ring<3;ring++){
      const pts=Array.from({length:101},(_,i)=>{const t=i*Math.PI/50, r=1.58+ring*.09;return proj([Math.cos(t)*r,1.3-ring*.055,Math.sin(t)*r])});
      path(pts);ctx.strokeStyle='rgba(104,240,157,'+(.3-ring*.06)+')';ctx.stroke();
    }
    for(const [ang,r,height] of particles){const p=proj([Math.cos(ang+time*.1)*r,height,Math.sin(ang+time*.1)*r]);ctx.globalAlpha=.28+Math.max(0,p[2])*.27;ctx.fillStyle='#96ffbd';ctx.beginPath();ctx.arc(p[0],p[1],p[2]>0?2:1,0,Math.PI*2);ctx.fill();}
    ctx.globalAlpha=1;
    for(const [s,opacity] of [[1.08,.30],[.8,.50],[.51,.94]]){
      const pts=corners.map(q=>proj(q.map(n=>n*s)));
      if(s<.6){
        const order=faces.map(f=>[f,f.reduce((n,i)=>n+pts[i][2],0)]).sort((u,v)=>u[1]-v[1]);
        for(const [f,z] of order){path(f.map(i=>pts[i]));ctx.closePath();ctx.fillStyle=z>0?'rgba(84,250,154,.21)':'rgba(28,143,91,.12)';ctx.fill();}
      }
      ctx.lineWidth=s<.6?1.75:1;
      for(const [i,j] of edge){path([pts[i],pts[j]]);ctx.strokeStyle='rgba(132,255,175,'+((pts[i][2]+pts[j][2]<0?.47:1)*opacity)+')';ctx.stroke();}
      ctx.fillStyle='#a7ffc5';for(const p of pts.filter(p=>p[2]>0)){ctx.beginPath();ctx.arc(p[0],p[1],s<.6?2.2:1.7,0,Math.PI*2);ctx.fill();}
    }
  }
  function tick(now){frame=0;if(paused||!visible||document.hidden){last=0;return;} if(last)time+=Math.min(50,now-last)/1000;last=now;dx+=(px-dx)*.075;dy+=(py-dy)*.075;draw();frame=requestAnimationFrame(tick);}
  function sync(){button.textContent=paused?'Play motion':'Pause motion';if(paused||!visible||document.hidden){cancelAnimationFrame(frame);frame=0;last=0;}else if(!frame)frame=requestAnimationFrame(tick);}
  function resize(){const r=panel.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);w=r.width;h=r.height;canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);ctx.setTransform(d,0,0,d,0,0);if(w&&h){draw();panel.classList.add('ready');}}
  panel.addEventListener('pointermove',e=>{if(paused||e.pointerType==='touch')return;const r=panel.getBoundingClientRect();px=(e.clientX-r.left-r.width/2)/r.width;py=(e.clientY-r.top-r.height/2)/r.height*.58;});
  panel.addEventListener('pointerleave',()=>{px=py=0;});button.addEventListener('click',()=>{paused=!paused;sync();});motion.addEventListener('change',e=>{paused=e.matches;sync();});
  document.addEventListener('visibilitychange',sync);new ResizeObserver(resize).observe(panel);
  if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();}).observe(panel);
  resize();button.hidden=false;sync();
})();
