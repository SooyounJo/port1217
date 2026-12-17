/* Nudge Mute angle view: the real CAD model (from the STL), studio-lit, frosted glass front, drag to turn it */
export function initNudgeViewer() {
  const VS='attribute vec3 p;attribute vec3 n;attribute float a;uniform mat4 M;uniform mat3 R;varying vec3 vn;varying float va;varying vec3 vp;varying vec3 vo;varying vec3 no;void main(){vn=R*n;va=a;vp=R*p;vo=p;no=n;gl_Position=M*vec4(p,1.);}';
  const FS='precision highp float;varying vec3 vn;varying float va;varying vec3 vp;varying vec3 vo;varying vec3 no;uniform float glass;uniform sampler2D uE;uniform sampler2D uD;uniform sampler2D uV;vec3 eq(sampler2D t,vec3 d){d=normalize(d);return texture2D(t,vec2(atan(d.x,-d.z)/6.2832+.5,acos(clamp(d.y,-1.,1.))/3.1416)).rgb;}uniform float uT;uniform float uBl;uniform vec2 uLo;uniform vec2 uHi;'+
    'float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}'+
    'float vn2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}'+
    'vec3 sDay(vec2 P,float t){float br=.5+.5*sin(t*.5);vec2 dq=P-vec2(.25,.5);dq+=.012*vec2(vn2(P*6.+t*.15)-.5,vn2(P*6.-t*.12+4.)-.5);vec2 hb=vec2(.185,.42)*(.97+.03*br);vec2 qd=abs(dq)-hb+.14;float sd=length(max(qd,0.))+min(max(qd.x,qd.y),0.)-.14;float dep=clamp(-sd/.2,0.,1.);'+
      'vec3 dc=mix(vec3(.97,.97,.99),vec3(.9,.88,1.),smoothstep(.3,1.,length(dq)*2.));vec3 c=vec3(.52,.66,.98);c=mix(c,vec3(.3,.96,.96),smoothstep(.14,.24,dep)*(1.-smoothstep(.34,.44,dep)));c=mix(c,vec3(.84,1.,.7),smoothstep(.34,.46,dep)*(1.-smoothstep(.62,.8,dep+.06*br)));c=mix(c,vec3(.42,.9,.4),smoothstep(.55,.85,dep+.08*br));return mix(dc,c,1.-smoothstep(-.008,.012,sd));}'+
    'vec3 sLun(vec2 P,float t){vec2 q=(P-vec2(.25,1.05))*vec2(1.6,1.);q+=.05*vec2(vn2(P*3.+t*.08)-.5,vn2(P*3.-t*.07+3.)-.5);float rr=length(q)/(.78+.04*sin(t*.4));rr+=.04*sin(atan(q.y,q.x)*3.+t*.3);vec3 c=vec3(1.,.72,.32);c=mix(c,vec3(.99,.42,.3),smoothstep(.25,.48,rr));c=mix(c,vec3(.88,.3,.6),smoothstep(.45,.66,rr));c=mix(c,vec3(.7,.62,.92),smoothstep(.64,.86,rr));return mix(c,vec3(.93,.93,.97),smoothstep(.84,1.08,rr));}'+
    'vec3 sNit(vec2 P,float t){vec2 q=P-vec2(.62,.05);q+=.06*vec2(vn2(P*2.5+t*.06)-.5,vn2(P*2.5-t*.05+6.)-.5);float g=1.-dot(q,normalize(vec2(-.55,.85)))*1.25-abs(dot(q,normalize(vec2(.85,.55))))*.55+.05*sin(t*.35)+.08*(vn2(vec2(P.x*3.+t*.2,P.y*2.))-.5);'+
      'vec3 c=vec3(0.,0.,.01);c=mix(c,vec3(.02,.06,.42),smoothstep(.05,.32,g));c=mix(c,vec3(.1,.45,.88),smoothstep(.3,.52,g));c=mix(c,vec3(.92,.88,.7),smoothstep(.52,.7,g));c=mix(c,vec3(1.,.78,.22),smoothstep(.68,.84,g));return mix(c,vec3(.98,.4,.08),smoothstep(.84,1.,g));}'+
    'vec3 sMsg(vec2 P,float t){vec3 c=mix(vec3(.08,.05,.18),vec3(.55,.3,.9),smoothstep(1.,0.,P.y+.15*sin(t*.4+P.x*6.)));float a=fract(t/5.);float top=exp(-P.y/.05)*smoothstep(0.,.15,a);float side=exp(-min(P.x,.5-P.x)/.03)*smoothstep(a*1.1-.1,a*1.1,1.-P.y);return c+vec3(1.,.95,.9)*(top+side*.8)*.9;}'+
    'vec3 sCall(vec2 P,float t){vec2 q=(P-vec2(.25,.55))*vec2(2.2,1.);float pu=.5+.5*sin(t*3.);float r=length(q)/(.32+.04*pu);vec3 c=vec3(.10,.10,.20);c=mix(vec3(1.,.55,.12),vec3(.95,.35,.18),smoothstep(.0,.5,r));c=mix(c,vec3(.55,.45,.85),smoothstep(.45,.9,r));c=mix(c,vec3(.12,.12,.25),smoothstep(.85,1.4,r));float ring=exp(-pow((r-1.05-.25*fract(t*.8))*6.,2.))*(1.-fract(t*.8));return c+vec3(1.,.8,.6)*ring*.6;}'+
    'vec3 sApp(vec2 P,float t){vec3 c=mix(vec3(.93,.93,.96),vec3(.82,.84,.92),P.y);for(int i=0;i<3;i++){float fi=float(i);float y=.22+fi*.16;float a=smoothstep(0.,.25,fract(t/6.)-fi*.08);float bx=smoothstep(.02,.0,abs(P.y-y)-.05)*smoothstep(.02,.0,abs(P.x-.25)-.2);vec3 col=fi<.5?vec3(.2,.45,.95):fi<1.5?vec3(.9,.3,.6):vec3(.2,.8,.4);c=mix(c,mix(vec3(.12,.14,.22),col,smoothstep(.06,.0,abs(P.x-.09))),bx*a);}return c;}'+
    'uniform float uMode;vec3 scene(vec2 P,float t){if(uMode>-.5){return uMode<.5?sDay(P,t):uMode<1.5?sLun(P,t):uMode<2.5?sNit(P,t):uMode<3.5?sMsg(P,t):uMode<4.5?sCall(P,t):sApp(P,t);}float k=mod(t/4.5,3.);float i=floor(k),f=smoothstep(.75,1.,fract(k));vec3 a=i<.5?sDay(P,t):i<1.5?sLun(P,t):sNit(P,t);vec3 b=i<.5?sLun(P,t):i<1.5?sNit(P,t):sDay(P,t);return mix(a,b,f);}'+
    'void main(){vec3 N=normalize(vn);vec3 V=vec3(0.,0.,1.);'+
    'vec3 L1=normalize(vec3(.75,.8,.5)),L2=normalize(vec3(.8,.15,.35)),L3=normalize(vec3(0.,-.4,-1.));'+
    'if(glass>4.5){vec2 uv=vec2((vo.z-uLo.x)/(uHi.x-uLo.x),(vo.y-uLo.y)/(uHi.y-uLo.y));vec2 cu=clamp(uv,0.,1.);vec2 tv=vec2(cu.x,1.-cu.y);vec3 a=vec3(0.);for(int i=0;i<12;i++){float an=float(i)*2.39996;float rr=.09*sqrt((float(i)+.5)/12.);a+=texture2D(uV,clamp(tv+vec2(cos(an),sin(an))*rr*vec2(1.,.5),0.,1.)).rgb/12.;}vec2 dd=max(abs(uv-.5)-.5,0.)*vec2(1.,2.);float d=length(dd);float g=exp(-d*5.)*(d>0.?1.:.3);gl_FragColor=vec4(a*a*g*2.2*uBl,1.);return;}'+
    'if(glass>3.5){vec2 q=vo.xz;vec2 b=abs(q-vec2(.06,.02))-vec2(.40,.44);float sd=length(max(b,0.))+min(max(b.x,b.y),0.);float soft=1.-smoothstep(-.05,.45,sd);float contact=1.-smoothstep(-.02,.06,sd);float shd=clamp(soft*.55+contact*.4,0.,.92);float fade=1.-smoothstep(.7,2.6,length(q));vec3 c=vec3(.24,.225,.21)+eq(uD,vec3(0.,1.,0.))*.06;gl_FragColor=vec4(c*(1.-shd*.95),fade*(.7+.3*shd));return;}'+
    'if(glass>2.5){if(!gl_FrontFacing)N=-N;vec3 Rf=reflect(-V,N);vec3 env=eq(uE,Rf);float s1=pow(max(dot(N,normalize(L1+V)),0.),80.)*1.2;float bru=.012*sin(length(vo.zy)*700.);gl_FragColor=vec4(vec3(.8,.82,.85)*env*1.15+s1+bru,1.);return;}'+
    'if(glass>1.5){if(!gl_FrontFacing)N=-N;vec3 col=vec3(.03,.03,.035)+max(dot(N,L1),0.)*.05;if(no.x<-.9){vec2 uv=vec2((vo.z-uLo.x)/(uHi.x-uLo.x),(vo.y-uLo.y)/(uHi.y-uLo.y));vec2 g=uv*vec2(32.,64.);vec2 ce=floor(g),f=fract(g)-.5;vec2 P=(ce+.5)/vec2(32.,64.);P=vec2(P.x*.5,1.-P.y);vec2 tv=vec2(uv.x,1.-uv.y);vec3 a=vec3(0.);for(int i=0;i<24;i++){float an=float(i)*2.39996;float rr=.024*sqrt((float(i)+.5)/24.);a+=texture2D(uV,tv+vec2(cos(an),sin(an))*rr*vec2(1.,.5)).rgb/24.;}vec2 gd=fract(uv*vec2(32.,64.))-.5;float dm=smoothstep(.52,.18,length(gd));col=pow(a,vec3(1.3))*2.1*(.5+.6*dm)+vec3(.02);}gl_FragColor=vec4(col,1.);return;}'+
    'if(glass>.5){if(!gl_FrontFacing)N=-N;float fr=pow(1.-abs(dot(N,V)),2.);float sp=pow(max(dot(N,normalize(L1+V)),0.),18.)*.18;vec3 rf=eq(uE,reflect(-V,N));gl_FragColor=vec4(mix(vec3(.93,.94,.96),rf,.35)+sp,.1+fr*.35);return;}'+
    'if(!gl_FrontFacing)N=-N;'+
    'float d1=max(dot(N,L1),0.),d2=max(dot(N,L2),0.),d3=max(dot(N,L3),0.);'+
    'float hemi=.5+.5*N.y;vec3 base=vec3(.84,.83,.81);'+
    'vec3 irr=eq(uD,N);vec3 col=base*(irr*.14+1.05*pow(d1,1.6)+.04*d2+.02)*va*va;col*=.95+.08*vn2(vo.xy*260.+vo.z*190.)+.04*(hs(gl_FragCoord.xy)-.5);'+
    'float sp=pow(max(dot(N,normalize(L1+V)),0.),48.)*.4;float fre=pow(1.-max(dot(N,V),0.),4.);float rim=0.;col+=eq(uD,reflect(-V,N))*fre*.35;'+
    'col+=sp+rim;col=col/(col+.4)*1.4;col=pow(col,vec3(.92));gl_FragColor=vec4(col,1.);}';
  function mat(yaw,pitch,asp){
    const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
    const r=[[cy,0,sy],[sy*sp,cp,-cy*sp],[-sy*cp,sp,cy*cp]];
    const f=1/Math.tan(0.24),d=6.3,nr=.1,fr=30,A=(fr+nr)/(nr-fr),B=2*fr*nr/(nr-fr);
    const M=new Float32Array(16);
    for(let c=0;c<3;c++){ M[c*4]=f/asp*r[0][c]; M[c*4+1]=f*r[1][c]; M[c*4+2]=A*r[2][c]; M[c*4+3]=-r[2][c]; }
    M[12]=0; M[13]=-0.02; M[14]=-A*d+B; M[15]=d;
    return { M, R:new Float32Array([r[0][0],r[1][0],r[2][0],r[0][1],r[1][1],r[2][1],r[0][2],r[1][2],r[2][2]]) };
  }
  const dec=b=>Uint8Array.from(atob(b),c=>c.charCodeAt(0));
  async function init(cv){
    cv.dataset.on='1';
    const gl=cv.getContext('webgl',{antialias:true,alpha:true,premultipliedAlpha:false}); if(!gl) return;
    const js=await (await fetch(cv.dataset.src)).json();
    const qv=new Int16Array(dec(js.v).buffer), qn=new Int8Array(dec(js.f).buffer), qa=js.ao?dec(js.ao):null;
    const n=js.n, pos=new Float32Array(n*9+216+(js.disc||[]).length*3+36), nor=new Float32Array(n*9+216+(js.disc||[]).length*3+36), ao=new Float32Array(n*3+72+(js.disc||[]).length+12);
    const map=(x,y,z)=>[y,z,-x];
    for(let t=0;t<n;t++){ const m=map(qn[t*3]/127,qn[t*3+1]/127,qn[t*3+2]/127);
      for(let v=0;v<3;v++){ const k=t*3+v,i=k*3, q=map(qv[i]/32767,qv[i+1]/32767,qv[i+2]/32767);
        pos.set(q,i); nor.set(m,i); ao[k]=qa?qa[k]/255:1; } }
    // frosted glass panel over the front opening (two triangles)
    const LB=(js.lbox||[]).map(g=>map(...g)), DC=(js.disc||[]).map(g=>map(...g)), G=js.gbox?LB.concat(DC,js.gbox.map(g=>map(...g))):null, nL=LB.length, nD=DC.length;
    if(G){ for(let t=0;t<G.length;t+=3){ const A=G[t],B=G[t+1],C=G[t+2],e1=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],e2=[C[0]-A[0],C[1]-A[1],C[2]-A[2]];
      let nn=[e1[1]*e2[2]-e1[2]*e2[1],e1[2]*e2[0]-e1[0]*e2[2],e1[0]*e2[1]-e1[1]*e2[0]];const l=Math.hypot(...nn)||1;nn=nn.map(v=>v/l);
      for(let k=0;k<3;k++){ pos.set(G[t+k],n*9+(t+k)*3); nor.set(nn,n*9+(t+k)*3); ao[n*3+t+k]=1; } } }
    const fb=n*3+(G?G.length:0), FY=-1.003, FS2=3.2; [[-FS2,FY,-FS2],[FS2,FY,-FS2],[FS2,FY,FS2],[-FS2,FY,-FS2],[FS2,FY,FS2],[-FS2,FY,FS2]].forEach((q,k)=>{pos.set(q,(fb+k)*3);nor.set([0,1,0],(fb+k)*3);ao[fb+k]=1;});
    const hb=fb+6; if(LB.length){ const fr=[]; let mnX=1e9; LB.forEach(q=>mnX=Math.min(mnX,q[0])); LB.forEach(q=>{ if(q[0]<mnX+0.004) fr.push(q); }); const cx=[0,1,2].map(i=>fr.reduce((a,q)=>a+q[i],0)/fr.length); const tri=LB.slice(0,0); 
      let y0=1e9,y1=-1e9,z0=1e9,z1=-1e9; fr.forEach(q=>{y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1]);z0=Math.min(z0,q[2]);z1=Math.max(z1,q[2]);}); const ey=(y1-y0)*.28, ez=(z1-z0)*.45, X=mnX-0.03;
      [[X,y0-ey,z0-ez],[X,y1+ey,z0-ez],[X,y1+ey,z1+ez],[X,y0-ey,z0-ez],[X,y1+ey,z1+ez],[X,y0-ey,z1+ez]].forEach((q,k)=>{pos.set(q,(hb+k)*3);nor.set([-1,0,0],(hb+k)*3);ao[hb+k]=1;}); }
    const sh=(t,src)=>{const o=gl.createShader(t);gl.shaderSource(o,src);gl.compileShader(o);return o;};
    const pr=gl.createProgram(); gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS)); gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS)); gl.linkProgram(pr); gl.useProgram(pr);
    const buf=(d,name,size)=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);const l=gl.getAttribLocation(pr,name);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,size,gl.FLOAT,false,0,0);};
    buf(pos,'p',3); buf(nor,'n',3); buf(ao,'a',1);
    const uM=gl.getUniformLocation(pr,'M'), uR=gl.getUniformLocation(pr,'R'), uG=gl.getUniformLocation(pr,'glass'), uT=gl.getUniformLocation(pr,'uT'), uLo=gl.getUniformLocation(pr,'uLo'), uHi=gl.getUniformLocation(pr,'uHi'), uMd=gl.getUniformLocation(pr,'uMode');
    const tex=(src,unit,nm)=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([200,200,200,255]));gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.uniform1i(gl.getUniformLocation(pr,nm),unit);const im=new Image();im.onload=()=>{gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);};im.src=src;};
    tex('img/env.jpg',0,'uE'); tex('img/env-d.jpg',1,'uD');
    const vtx=gl.createTexture();gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,vtx);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([0,0,0,255]));['TEXTURE_WRAP_S','TEXTURE_WRAP_T'].forEach(k=>gl.texParameteri(gl.TEXTURE_2D,gl[k],gl.CLAMP_TO_EDGE));gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.uniform1i(gl.getUniformLocation(pr,'uV'),2);
    const vid=document.createElement('video');vid.muted=true;vid.loop=true;vid.playsInline=true;vid.setAttribute('playsinline','');let vsrc='';
    cv._vidTick=()=>{ const want=cv.dataset.vid||'img/mute-ui-1.mp4'; if(want!==vsrc){vsrc=want;vid.src=want;vid.play().catch(()=>{});} if(vid.paused)vid.play().catch(()=>{}); if(vid.readyState>=2){gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,vtx);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,vid);} }; gl.uniform1f(uMd, cv.dataset.mode!=null?+cv.dataset.mode:-1);
    if(nL){ let a=[1e9,1e9],b=[-1e9,-1e9]; LB.forEach(q=>{a[0]=Math.min(a[0],q[2]);a[1]=Math.min(a[1],q[1]);b[0]=Math.max(b[0],q[2]);b[1]=Math.max(b[1],q[1]);}); gl.uniform2f(uLo,a[0],a[1]); gl.uniform2f(uHi,b[0],b[1]); }
    gl.enable(gl.DEPTH_TEST);
    const Y0=+(cv.dataset.yaw||0.9), P0=0.12; let yaw=Y0, pitch=P0, vy=0, drag=false, x0=0, y0=0, last=performance.now(), idle=0;
    const st=cv.closest('.stage'), sec=cv.closest('section');
    st.addEventListener('pointerdown',e=>{ if(+(cv.dataset.spin||0)>0.35) return; drag=true;x0=e.clientX;y0=e.clientY;st.classList.add('used');st.setPointerCapture(e.pointerId);e.preventDefault();});
    st.addEventListener('pointermove',e=>{ if(!drag) return; vy=(e.clientX-x0)*0.008; yaw+=vy; pitch=Math.max(-0.4,Math.min(0.6,pitch+(e.clientY-y0)*0.005)); x0=e.clientX; y0=e.clientY; });
    st.addEventListener('pointerup',()=>{drag=false;});
    (function frame(now){
      requestAnimationFrame(frame);
      if(!sec.classList.contains('in')) return;
      const dt=Math.min(.05,(now-last)/1000); last=now;
      if(!drag){ vy*=0.9; yaw+=vy; idle+=dt; if(idle>1.6){ const tg=Y0+Math.round((yaw-Y0)/(Math.PI*2))*Math.PI*2; yaw+=(tg-yaw)*Math.min(1,dt*2.2); pitch+=(P0-pitch)*Math.min(1,dt*2.2); } } else idle=0;
      const dpr=Math.min(devicePixelRatio,2), w=cv.clientWidth*dpr|0, h=cv.clientHeight*dpr|0;
      if(!w||!h) return;
      if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;}
      gl.viewport(0,0,w,h); gl.clearColor(0,0,0,0); gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      cv._sp=(cv._sp||0)+((+(cv.dataset.spin||0))-(cv._sp||0))*Math.min(1,dt*1.6); if(+(cv.dataset.spin||0)>0.35){ yaw+=(Y0-yaw)*Math.min(1,dt*4); pitch+=(P0-pitch)*Math.min(1,dt*4); vy=0; } const m=mat(yaw+cv._sp*(1.8-Y0),pitch,w/h); gl.uniformMatrix4fv(uM,false,m.M); gl.uniformMatrix3fv(uR,false,m.R);
      gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); gl.uniform1f(uG,4); gl.drawArrays(gl.TRIANGLES,fb,6); gl.disable(gl.BLEND); gl.depthMask(true); gl.uniform1f(uG,0); gl.drawArrays(gl.TRIANGLES,0,n*3); if(nL){ if(cv._vidTick)cv._vidTick(); gl.uniform1f(uT,now/1000); gl.uniform1f(uMd, cv.dataset.mode!=null?+cv.dataset.mode:-1); gl.uniform1f(uG,2); gl.drawArrays(gl.TRIANGLES,n*3,nL); } if(nD){ gl.uniform1f(uG,3); gl.drawArrays(gl.TRIANGLES,n*3+nL,nD); }
      if(G){ gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); gl.uniform1f(uG,1); gl.drawArrays(gl.TRIANGLES,n*3+nL+nD,G.length-nL-nD); if(nL){ gl.uniform1f(gl.getUniformLocation(pr,'uBl'),0.55+0.6*(+(cv.dataset.spin||0))); gl.disable(gl.DEPTH_TEST); gl.blendFunc(gl.ONE,gl.ONE); gl.uniform1f(uG,5); gl.drawArrays(gl.TRIANGLES,hb,6); gl.enable(gl.DEPTH_TEST); } gl.depthMask(true); }
    })(last);
  }
  window.__nm3d=()=>document.querySelectorAll('#pages canvas.nm3d:not([data-on])').forEach(init);
}
