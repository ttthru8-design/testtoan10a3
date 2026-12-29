// Heliora — các lớp cảnh "vòng kinh tuyến" và bảy hành tinh. Mọi hình đều tính từ công thức, không dùng ảnh ngoài.
// PIECE: 0 trời · 1 hai trụ · 2 vòng chia độ · 3 vòng trong · 4 vòng nhỏ · 5 mặt đất · 6 trăng khuyết · 10..16 hành tinh
#version 300 es
precision highp float;
uniform vec2 uRes, uOff; uniform int PIECE; uniform float uAsp;
out vec4 o;
float h1(float n){return fract(sin(n)*43758.5453);}
float h3(vec3 p){p=fract(p*.3183099+vec3(.71,.113,.419));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
vec2 h22(vec2 p){p=vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3)));return fract(sin(p)*43758.5453);}
float no(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*f*(f*(f*6.-15.)+10.);
 return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
const mat3 M=mat3(0.,.8,.6,-.8,.36,-.48,-.6,-.48,.64);
float fbm(vec3 p,int n){float a=.5,s=0.;for(int i=0;i<n;i++){s+=a*no(p);p=M*p*2.03;a*=.5;}return s;}
mat2 R(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
vec3 AMB=vec3(1.,.66,.32);

// ---------- Hình khối của cổng ----------
float box(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float cylZ(vec3 p,float r,float h,float e){vec2 d=vec2(length(p.xy)-r,abs(p.z)-h)+e;return min(max(d.x,d.y),0.)+length(max(d,0.))-e;}
float ring(vec3 p,float r,float w,float t,float e){vec2 d=abs(vec2(length(p.xy)-r,p.z))-vec2(w,t)+e;return min(max(d.x,d.y),0.)+length(max(d,0.))-e;}
float notch(vec3 p,float n,float r0,float r1,float hw,float z){ // rãnh khắc theo góc
 float a=atan(p.y,p.x),k=6.2831853/n,q=(fract(a/k+.5)-.5)*k,r=length(p.xy);return max(max(abs(q)*r-hw,abs(r-(r0+r1)*.5)-(r1-r0)*.5),z);}
float map(vec3 p){
 float d=1e3;
 if(PIECE==1){
  vec3 q=p;q.x=abs(q.x);
  float x=q.x-1.42;
  d=box(vec3(x,q.y+.10,q.z),vec3(.205-.02*q.y,1.44,.26),.018);               // trụ, hơi thót lên trên
  d=max(d,-box(vec3(x,q.y+.62,q.z-.28),vec3(.085,.62,.05),.01));              // hốc khắc phía trước
  d=max(d,-box(vec3(x,q.y-.80,q.z-.28),vec3(.085,.32,.05),.01));
  d=min(d,box(vec3(x,q.y+.62,q.z-.232),vec3(.012,.60,.02),.004));             // gân nổi giữa hốc
  d=min(d,box(vec3(x,q.y+1.50,q.z),vec3(.33,.12,.36),.02));                   // bệ
  d=min(d,box(vec3(x,q.y+1.34,q.z),vec3(.275,.05,.31),.012));
  d=min(d,box(vec3(x,q.y-1.36,q.z),vec3(.225,.045,.30),.012));                // mũ trụ
  d=min(d,box(vec3(x,q.y-1.46,q.z),vec3(.165,.05,.23),.012));
  float c=cylZ(vec3(x,q.y,q.z),.215,.30,.012);d=min(d,c);                     // ổ trục
  d=max(d,-cylZ(vec3(x,q.y,q.z-.31),.165,.05,.006));
  d=min(d,ring(vec3(x,q.y,q.z-.27),.115,.012,.03,.004));
  d=min(d,cylZ(vec3(x,q.y,q.z),.055,.33,.01));
  vec3 t=vec3(q.x-1.16,q.y,q.z);d=min(d,max(length(t.yz)-.062,abs(t.x)-.12)); // trục nối vào vòng
  return d;}
 if(PIECE==2){
  d=ring(p,1.,.082,.105,.010);
  d=max(d,-ring(vec3(p.xy,p.z-.112),1.0,.052,.020,.004));                      // lòng máng mặt trước
  d=max(d,-notch(p,72.,.955,.985,.0045,-(p.z-.075)));                          // vạch 5°
  d=max(d,-notch(p,12.,.948,1.048,.010,-(p.z-.070)));                          // vạch 30°
  d=min(d,ring(vec3(p.xy,p.z),1.094,.016,.050,.006));                          // gờ ngoài
  d=min(d,ring(vec3(p.xy,p.z),.905,.013,.070,.006));                           // gờ trong
  float a=atan(p.y,p.x),k=6.2831853/8.,q=(fract(a/k)-.5)*k;vec2 c=vec2(cos(q),sin(q))*length(p.xy);
  d=min(d,box(vec3(c.x-1.0,c.y,p.z),vec3(.112,.050,.128),.010));               // tám gối đỡ
  d=max(d,-cylZ(vec3(c.x-1.0,c.y,p.z-.135),.022,.02,.003));
  return d;}
 if(PIECE==3){
  p.yz=R(.30)*p.yz;p.xy=R(.35)*p.xy;
  d=ring(p,1.,.050,.075,.008);d=max(d,-ring(vec3(p.xy,p.z-.080),1.,.028,.014,.003));
  d=max(d,-notch(p,120.,.990,1.022,.0036,-(p.z-.050)));
  float a=atan(p.y,p.x),k=6.2831853/4.,q=(fract(a/k)-.5)*k;vec2 c=vec2(cos(q),sin(q))*length(p.xy);
  d=min(d,box(vec3(c.x-1.0,c.y,p.z),vec3(.075,.085,.092),.010));
  d=min(d,box(vec3(c.x-1.07,c.y,p.z),vec3(.05,.022,.022),.006));
  return d;}
 // vòng nhỏ
 p.xz=R(-.34)*p.xz;p.yz=R(-.16)*p.yz;
 d=ring(p,1.,.026,.040,.006);d=min(d,ring(p,.955,.008,.075,.004));
 float a=atan(p.y,p.x),k=6.2831853/24.,q=(fract(a/k)-.5)*k;vec2 c=vec2(cos(q),sin(q))*length(p.xy);
 d=min(d,box(vec3(c.x-.975,c.y,p.z),vec3(.022,.008,.055),.003));
 return d;}
vec3 nor(vec3 p){vec2 e=vec2(.0011,0);return normalize(vec3(map(p+e.xyy)-map(p-e.xyy),map(p+e.yxy)-map(p-e.yxy),map(p+e.yyx)-map(p-e.yyx)));}
float occ(vec3 p,vec3 n){float s=0.,w=1.;for(int i=1;i<6;i++){float h=.022*float(i*i)*.6+.006;s+=(h-map(p+n*h))*w;w*=.72;}return clamp(1.-3.2*s,0.,1.);}
float sha(vec3 p,vec3 l,float m){float r=1.,t=.02;for(int i=0;i<44;i++){float h=map(p+l*t);r=min(r,9.*h/t);t+=clamp(h,.012,.12);if(r<.01||t>m)break;}return clamp(r,0.,1.);}
vec4 gate(vec2 uv){
 float ext=PIECE==1?2.10:1.24; vec3 ro=vec3(0,PIECE==1?-.12:0.,7.),rd=normalize(vec3(uv*ext*(7./7.),-7.));
 float t=5.6;bool hit=false;for(int i=0;i<260;i++){float d=map(ro+rd*t);if(d<.0004*t*.25){hit=true;break;}t+=d*.72;if(t>9.2)break;}
 if(!hit)return vec4(0);
 vec3 p=ro+rd*t,n=nor(p);
 // sần đá: đổi pháp tuyến bằng nhiễu
 vec3 q=p*vec3(9.,9.,9.);vec2 e=vec2(.02,0);float b0=fbm(q,5);vec3 g=vec3(fbm(q+e.xyy,5)-b0,fbm(q+e.yxy,5)-b0,fbm(q+e.yyx,5)-b0)/e.x;n=normalize(n-g*.055);
 float st=fbm(p*vec3(2.2,5.,2.2)+3.,5),fine=fbm(p*38.,3),ao=occ(p,n);
 float metal=0.;
 if(PIECE==1){vec3 w=vec3(abs(p.x)-1.42,p.yz);float rr=length(w.xy);metal=(rr<.128&&p.z>.2)?1.:0.;if(abs(p.x)<1.21)metal=1.;}
 if(PIECE==2){float r=length(p.xy);metal=(r>1.077||r<.918)?1.:0.;}
 if(PIECE==3)metal=.55;if(PIECE==4)metal=1.;
 vec3 alb=mix(vec3(.150,.165,.200)*(.35+1.05*st)*(.7+.6*fine),vec3(.46,.31,.17)*(.45+.8*st),metal);
 vec3 v=-rd;
 // mặt trời ở giữa cổng, lùi về sau; ánh trời lạnh từ trên trái
 vec3 S=vec3(0.,0.,-1.1)-p;float sd=length(S);S/=sd;float sh=sha(p+n*.004,S,sd);
 vec3 c=vec3(0);
 float df=max(dot(n,S),0.),wr=max(dot(n,S)*.6+.4,0.);
 c+=alb*vec3(1.,.62,.30)*(df*(PIECE==1?6.:3.4)*sh+wr*.36*ao)/(1.+.32*sd*sd);
 vec3 H1=normalize(S+v);c+=vec3(1.,.74,.44)*pow(max(dot(n,H1),0.),mix(28.,46.,metal))*mix(.35,1.6,metal)*sh;
 float fr=pow(1.-max(dot(n,v),0.),3.5);c+=vec3(1.,.66,.36)*fr*(.55*max(dot(n,S),0.)+.04)*sh;
 vec3 K=normalize(vec3(-.55,.75,.62));float ks=sha(p+n*.004,K,1.6);
 c+=alb*vec3(.50,.64,.90)*max(dot(n,K),0.)*.62*(.15+.85*ks);
 vec3 H2=normalize(K+v);c+=vec3(.55,.72,1.)*pow(max(dot(n,H2),0.),40.)*mix(.05,.40,metal)*ks;
 c+=alb*vec3(.24,.32,.50)*(.55+.45*n.y)*ao*.30;
 c*=mix(.35,1.,ao);
 // vạch 30° giữ một chút sáng hổ phách, như khắc rồi thếp đồng
 if(PIECE==2){float a=atan(p.y,p.x),k=6.2831853/12.,qa=(fract(a/k+.5)-.5)*k,r=length(p.xy);if(abs(qa)*r<.0085&&r>.95&&r<1.046&&p.z>.05)c+=AMB*.62;}
 if(PIECE==1&&p.z>.2){float x=abs(p.x)-1.42;if(abs(x)<.0045&&p.y<-.02-.03&&p.y>-1.2)c+=AMB*.16;}
 if(PIECE==1)c*=mix(.38,1.,smoothstep(-1.75,-.55,p.y));
 return vec4(c,1);}

// ---------- Trời ----------
vec3 stars(vec2 p){vec3 c=vec3(0);for(int k=0;k<4;k++){float s=k==0?26.:k==1?52.:k==2?95.:150.;vec2 g=p*s,i=floor(g);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 j=i+vec2(x,y),r=h22(j+float(k)*17.);float m=h1(dot(j,vec2(7.13,157.7))+float(k));if(m<(k==0?.80:k==1?.62:.45))continue;vec2 d=g-j-r;float sz=mix(.018,.05,pow(h1(m*91.),6.))*(k==0?1.6:1.)*(s/26.*.42+.58),b=exp(-dot(d,d)/(sz*sz))*mix(.25,1.,pow(h1(m*13.),3.));vec3 t=mix(vec3(1.,.80,.60),vec3(.70,.82,1.),h1(m*37.));c+=b*t*(k<2?1.1:.6);}}return c;}
vec4 sky(vec2 uv){vec2 p=uv*vec2(uAsp,1.);vec3 base=mix(vec3(.0060,.0100,.0235),vec3(.0032,.0048,.0130),smoothstep(-.9,1.,uv.y));
 vec2 q=R(.62)*p;float band=exp(-q.y*q.y*2.6);vec3 w=vec3(q*1.5,.3);w+=.7*vec3(fbm(w*1.3,5),fbm(w*1.3+9.,5),0.);
 float a=fbm(w*1.6+4.,7),d=fbm(w*2.6+vec3(11.,2.,5.),7);float neb=band*smoothstep(.34,.78,a);float dust=smoothstep(.46,.66,d)*band;
 vec3 c=base+vec3(.026,.043,.070)*neb*.80+vec3(.060,.046,.036)*neb*smoothstep(.45,.8,a)*exp(-dot(p-vec2(.25,.0),p-vec2(.25,.0))*.8)*1.1;
 vec3 s=stars(p+3.);float dense=.30+1.1*neb;c+=s*dense*(1.-.85*dust);c*=1.-.60*dust;return vec4(c,1);}

// ---------- Mặt đất ----------
float ter(vec2 p,int n){float a=.5,s=0.;vec2 q=p;for(int i=0;i<n;i++){float v=no(vec3(q,1.7));s+=a*(i<3?1.-abs(2.*v-1.):v);q=mat2(1.6,1.2,-1.2,1.6)*q;a*=.47;}
 float far=smoothstep(4.,15.,p.y);float side=smoothstep(.12,1.1,abs(p.x)/(1.2+p.y*.55));
 return s*mix(.32,1.15,side*(.35+far*1.4))+far*side*.55-.40;}
vec4 ground(vec2 uv){vec3 ro=vec3(0.,.92,0.),rd=normalize(vec3(uv.x*uAsp*.62,uv.y*.62-.115,1.));
 float t=.3,h=0.;bool hit=false;for(int i=0;i<420;i++){vec3 p=ro+rd*t;h=p.y-ter(p.xz,9);if(h<.0012*t){hit=true;break;}t+=h*.34;if(t>26.)break;}
 if(!hit)return vec4(0);vec3 p=ro+rd*t;vec2 e=vec2(.0016*t,0);vec3 n=normalize(vec3(ter(p.xz-e.xy,11)-ter(p.xz+e.xy,11),2.*e.x,ter(p.xz-e.yx,11)-ter(p.xz+e.yx,11)));
 vec3 L=normalize(vec3(0.,2.6,17.)-p);float sh=1.,s=.05;for(int i=0;i<60;i++){vec3 q=p+L*s;float d=q.y-ter(q.xz,6);sh=min(sh,10.*d/s);s+=clamp(d,.03,.5);if(sh<.01||s>12.)break;}sh=clamp(sh,0.,1.);
 vec3 alb=vec3(.15,.165,.21)*(.6+.8*fbm(p*3.,5));vec3 c=alb*vec3(1.,.68,.38)*max(dot(n,L),0.)*2.5*sh;
 c+=vec3(1.,.70,.42)*pow(1.-max(dot(n,-rd),0.),4.)*.22*sh;c+=alb*vec3(.34,.46,.70)*(.42+.58*n.y)*.11;
 c+=alb*vec3(.5,.66,1.)*max(dot(n,normalize(vec3(-.6,.7,-.4))),0.)*.14;
 float fog=1.-exp(-max(t-2.5,0.)*.11);vec3 fc=mix(vec3(.0085,.0135,.028),vec3(.115,.070,.038),exp(-pow(rd.x*2.1,2.)));c=mix(c,fc,fog*.92);
 c*=smoothstep(-1.02,-.35,uv.y)*.85+.15;return vec4(c,1);}

// ---------- Hành tinh ----------
vec2 vor(vec3 x){vec3 i=floor(x),f=fract(x);float a=9.,b=9.;for(int z=-1;z<=1;z++)for(int y=-1;y<=1;y++)for(int k=-1;k<=1;k++){vec3 g=vec3(k,y,z);vec3 q=i+g;vec3 r=g+vec3(h3(q),h3(q+31.),h3(q+77.))-f;float d=dot(r,r);if(d<a){b=a;a=d;}else if(d<b)b=d;}return sqrt(vec2(a,b));}
float line(float x,float w){float f=abs(fract(x)-.5);return smoothstep(.5-w,.5-w*.35,f);}
float hgt(vec3 p,int k){
 if(k==0){vec3 q=p*4.2;float m=min(min(abs(fract(q.x)-.5),abs(fract(q.y)-.5)),abs(fract(q.z)-.5));vec3 c=floor(q+.0);return .05*h3(c)+.012*fbm(p*9.,4);}
 if(k==2){vec2 v=vor(p*3.6);return .16*smoothstep(.03,.22,v.y-v.x)+.03*fbm(p*12.,4);}
 if(k==3){return .30*smoothstep(.47,.60,fbm(p*1.7+2.,7))*(.6+.8*fbm(p*5.,6));}
 if(k==4){float a=p.y*7.+1.6*fbm(p*1.6,4);return .05*abs(fract(a)-.5)*2.+.03*fbm(p*8.,4);}
 if(k==6){float h=.14*fbm(p*3.,7);for(int i=0;i<3;i++){float s=i==0?1.7:i==1?3.6:7.;vec2 v=vor(p*s+float(i)*9.);float r=v.x;h+=(i==0?.10:.05)*(smoothstep(.20,.32,r)-1.)*step(r,.42)+(i==0?.05:.025)*exp(-pow((r-.34)*16.,2.));}return h;}
 return 0.;}
vec3 surf(vec3 p,int k,out float em,out float gl){em=0.;gl=.0;
 if(k==0){vec3 q=p*4.2;float t=h3(floor(q));vec3 c=mix(vec3(.20,.23,.52),vec3(.62,.68,1.),.15+.75*t);float a=atan(p.z,p.x)/6.2831853,la=asin(clamp(p.y,-1.,1.))/3.14159;float g=max(line(a*24.,.035),line(la*12.+.5,.035));c=mix(c,vec3(.92,.94,1.),g*.75);gl=.25;return c;}
 if(k==1){float w=fbm(p*vec3(2.,5.,2.),5);float y=p.y*5.2+1.1*w+.35*fbm(p*vec3(5.,16.,5.),5);float b=.5+.5*sin(y*2.6),b2=fbm(vec3(y*2.1,1.,4.),4);vec3 c=mix(vec3(.10,.25,.46),vec3(.62,.84,.98),b*.7+b2*.35);c=mix(c,vec3(.92,.95,.98),smoothstep(.62,.8,b2)*.6);vec2 s=vec2(atan(p.z,p.x)-1.2,(p.y+.28)*3.);float e=length(s*vec2(1.4,1.6));c=mix(c,vec3(.95,.80,.66),smoothstep(.42,.12,e)*.75);return c;}
 if(k==2){vec2 v=vor(p*3.6);float e=v.y-v.x;vec3 c=mix(vec3(.03,.16,.17),vec3(.16,.60,.57),fbm(p*5.,5)*.9+.1);em=smoothstep(.10,.0,e)*.9;gl=.35;return c;}
 if(k==3){float h=fbm(p*1.7+2.,7),l=smoothstep(.47,.52,h);vec3 sea=mix(vec3(.02,.10,.13),vec3(.05,.26,.27),smoothstep(.30,.47,h));vec3 la=mix(vec3(.13,.32,.12),vec3(.62,.78,.42),smoothstep(.52,.72,h+.25*fbm(p*8.,5)-.12));vec3 c=mix(sea,la,l);gl=(1.-l)*.9;vec3 q=p*2.4+vec3(4.,1.,7.);q+=.8*fbm(q*1.2,5);float cl=smoothstep(.52,.74,fbm(q,7));return mix(c,vec3(.93,.96,.95),cl*.85);}
 if(k==4){float a=p.y*7.+1.6*fbm(p*1.6,4),i=floor(a);float t=h1(i*3.7);vec3 c=mix(vec3(.60,.27,.20),vec3(.98,.74,.62),t);c=mix(c,vec3(1.,.90,.82),smoothstep(.40,.48,abs(fract(a)-.5))*.5);return c*(.75+.45*fbm(p*7.,5));}
 if(k==5){vec3 q=p*1.5;q+=1.5*vec3(fbm(q+1.,5),fbm(q+7.,5),fbm(q+13.,5));q+=1.3*vec3(fbm(q*1.2+3.,5),fbm(q*1.2+5.,5),0.);float f=fbm(q*1.3,6),v=abs(fract(f*7.)-.5)*2.;vec3 c=mix(vec3(.26,.13,.34),vec3(.90,.72,.94),smoothstep(.1,.95,v));c=mix(c,vec3(.97,.93,.90),smoothstep(.62,.72,f)*.7);gl=.2;return c;}
 float s=fbm(p*vec3(2.,9.,2.),6);vec3 c=mix(vec3(.38,.27,.15),vec3(.90,.78,.53),.25+.9*s*fbm(p*4.,5)*1.6);return c;}
vec4 planet(vec2 uv,int k){
 float rad=k==1?.60:.86;vec2 u=uv/rad;float r2=dot(u,u);vec3 L=normalize(vec3(.95,.12,.24));vec4 res=vec4(0);
 vec3 at=k==0?vec3(.56,.61,1.):k==1?vec3(.49,.78,1.):k==2?vec3(.31,.82,.77):k==3?vec3(.60,.88,.62):k==4?vec3(1.,.66,.54):k==5?vec3(.86,.66,.90):vec3(.90,.78,.55);
 vec4 rb=vec4(0),rf=vec4(0);
 if(k==1){vec2 q=R(-.36)*uv;vec2 e=vec2(q.x,q.y/.26);float r=length(e);if(r>.70&&r<.985){float d=.35+.65*fbm(vec3(r*34.,2.,1.),4);d*=smoothstep(.70,.73,r)*smoothstep(.985,.96,r)*(1.-.85*smoothstep(.012,.004,abs(r-.865)));vec4 c=vec4(vec3(.74,.86,.95)*(.55+.45*q.x/r)*d,d*.92);if(q.y<0.)rf=c;else rb=c;}}
 if(r2<1.){vec3 n=vec3(u,sqrt(1.-r2));vec3 p=n;p.xy=R(k==1?-.36:.28)*p.xy;p.xz=R(float(k)*1.3+.4)*p.xz;
  float em,gl;vec3 a=surf(p,k,em,gl);float e=.006,h=hgt(p,k);vec3 g=vec3(hgt(p+vec3(e,0,0),k)-h,hgt(p+vec3(0,e,0),k)-h,hgt(p+vec3(0,0,e),k)-h)/e;g.xz=R(-(float(k)*1.3+.4))*g.xz;g.xy=R(-(k==1?-.36:.28))*g.xy;vec3 nn=normalize(n-1.15*(g-dot(g,n)*n));
  float d=max(dot(nn,L),0.),dw=smoothstep(-.12,.62,dot(n,L));vec3 c=a*(d*1.75+.012)*mix(.25,1.,dw)+a*at*.012;c+=gl*pow(max(dot(nn,normalize(L+vec3(0,0,1))),0.),46.)*.75;c+=at*em*.9*(.25+.75*dw);
  float f=pow(1.-n.z,2.6);c+=at*f*(.05+1.05*dw)*.8;
  if(k==1){vec2 q=R(-.36)*(uv+vec2(-.05,.05));float r=length(vec2(q.x,q.y/.26));c*=1.-.5*smoothstep(.70,.74,r)*smoothstep(.985,.93,r)*step(0.,q.y)*dw;}
  res=vec4(c,1.);res*=smoothstep(1.,.985,sqrt(r2));}
 float gd=sqrt(r2);if(gd>.97){float gA=exp(-(gd-1.)*24.)*smoothstep(-.6,.9,dot(normalize(u),L.xy))*.55*smoothstep(1.,.93,length(uv));vec4 G=vec4(at*gA,gA*.6);res=res+G*(1.-res.a);}
 res=res+rb*(1.-res.a);res=rf+res*(1.-rf.a);return res;}
// trăng khuyết lớn phía sau cổng
vec4 moon(vec2 uv){vec2 u=uv/.90;float r2=dot(u,u);if(r2>1.)return vec4(0);vec3 n=vec3(u,sqrt(1.-r2)),p=n;p.xy=R(.5)*p.xy;p.xz=R(2.1)*p.xz;vec3 L=normalize(vec3(-.80,-.34,-.46));float e=.004,h=hgt(p,6);vec3 g=vec3(hgt(p+vec3(e,0,0),6)-h,hgt(p+vec3(0,e,0),6)-h,hgt(p+vec3(0,0,e),6)-h)/e;g.xz=R(-2.1)*g.xz;g.xy=R(-.5)*g.xy;vec3 nn=normalize(n-.7*(g-dot(g,n)*n));float d=max(dot(nn,L),0.);vec3 a=vec3(.52,.56,.66)*(.6+.8*fbm(p*4.,6));vec3 c=a*d*vec3(1.05,.95,.86)*.75+a*vec3(.004,.006,.012);float A=smoothstep(1.,.992,sqrt(r2));return vec4(c*A,A);}
void main(){
 vec4 s=vec4(0);const int A=2;for(int j=0;j<A;j++)for(int i=0;i<A;i++){vec2 f=gl_FragCoord.xy+uOff+(vec2(i,j)+.5)/float(A)-.5,uv=f/uRes*2.-1.;
  if(PIECE==0)s+=sky(uv);else if(PIECE<5)s+=gate(uv);else if(PIECE==5)s+=ground(uv);else if(PIECE==6)s+=moon(uv);else s+=planet(uv,PIECE-10);}
 s/=float(A*A);vec3 c=s.a>0.?s.rgb/s.a:vec3(0);
 if(PIECE<7){c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);}else c=1.-exp(-c*1.35);
 c=pow(clamp(c,0.,1.),vec3(1./2.2));o=vec4(c,s.a);}
