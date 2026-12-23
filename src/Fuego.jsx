// La llama de Hendy en 3D: un shader dibuja monedas sólidas y fuego volumétrico. Si el equipo no puede, queda el dibujo plano.
import { useEffect, useRef, useState } from "react";
import { LlamaPlana } from "./componentes.jsx";

// Preferencia de la persona (Perfil): "no" deja la llama quieta.
export const llamaQuieta = () => { try { return localStorage.getItem("hendy_llama") === "no"; } catch { return false; } };

const VERT = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
const FRAG = `precision highp float;
uniform vec2 R;uniform float T,F,M,S;
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ruido(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
const float G=.15;
float pila(vec3 p,float n){
 float k=clamp(floor(p.y/G),0.,n-1.);
 p.xz-=.045*vec2(sin(k*2.4+n),cos(k*3.7+n));
 float y=abs(p.y-(k+.5)*G)-G*.5+.022,r=length(p.xz);
 vec2 d=vec2(r-.6,y);
 float s=min(max(d.x,d.y),0.)+length(max(d,0.))-.02;
 return s;}
vec3 N3;
float solido(vec3 p){
 float a=pila(p-vec3(0.,0.,.22),N3.x),b=pila(p-vec3(-1.12,0.,-.2),N3.y),c=pila(p-vec3(1.1,0.,-.1),N3.z);
 return min(a,min(b,c));}
float lobulo(vec3 q,float x,float alto,float ancho,float fase){
 float h=q.y/alto;if(h<-.08||h>1.08)return -1.;
 float s=clamp(h,0.,1.);
 q.x-=x*(1.-.35*s)+(.17*sin(s*3.4-T*2.3+fase)+.07*sin(s*7.-T*3.9+fase))*s;
 q.z-=.1*sin(s*3.-T*1.9+fase*2.)*s;
 float r=ancho*pow(s+.035,.42)*pow(1.-s,.78)*1.55;
 return r-length(q.xz*vec2(1.,1.12));}
float fuego(vec3 q){
 float a=lobulo(q,.06,1.,.47,0.),b=lobulo(q,-.25,.7,.29,1.7),c=lobulo(q,.27,.52,.27,3.1);
 float m=max(a,max(b,c));
 float n=ruido(q*vec3(3.6,2.3,3.6)-vec3(0.,T*1.9,0.))+.5*ruido(q*vec3(7.,4.5,7.)-vec3(0.,T*3.1,0.));
 return m+(n-.75)*.2*(.25+clamp(q.y,0.,1.));}
void main(){
 vec2 u=(2.*gl_FragCoord.xy-R)/R.y;
 float n=max(1.,floor(M*8.+.5));N3=vec3(n,max(1.,floor(n*.62+.5)),max(1.,floor(n*.42+.5)));
 vec3 ro=vec3(sin(T*.35)*.35,2.15,6.6),ta=vec3(0.,1.42,0.);
 vec3 w=normalize(ta-ro),x=normalize(cross(w,vec3(0,1,0))),y=cross(x,w),rd=normalize(u.x*x+u.y*y+3.25*w);
 float base=n*G,alto=.75+F*1.75-base*.25*F;
 float asp=R.x/R.y,bor=smoothstep(1.,.45,abs(u.x)/asp)*smoothstep(-1.,-.62,u.y)*smoothstep(1.,.5,u.y);
 float luz=.85+.15*S*sin(T*7.)*sin(T*4.3);
 vec4 o=vec4(0.);float t=4.4,lim=9.5;bool dio=false;
 for(int i=0;i<44;i++){vec3 p=ro+rd*t;float d=solido(p);if(d<.004){dio=true;break;}t+=d*.85;if(t>9.5||p.y<-.05)break;}
 vec3 L=vec3(0.,base+alto*.42,.35);
 if(dio){lim=t;vec3 p=ro+rd*t;vec2 e=vec2(.004,0.);
  vec3 N=normalize(vec3(solido(p+e.xyy)-solido(p-e.xyy),solido(p+e.yxy)-solido(p-e.yxy),solido(p+e.yyx)-solido(p-e.yyx)));
  vec3 l=L-p;float dl=length(l);l/=dl;
  vec3 k=normalize(vec3(-.55,.75,.8)),H=normalize(k-rd),HL=normalize(l-rd);
  float dif=max(dot(N,k),0.),df=max(dot(N,l),0.)/(1.+dl*dl*.35);
  float canto=N.y<.5?.78+.22*sin(atan(p.x,p.z)*60.):1.;
  vec3 oro=mix(vec3(.62,.3,.05),vec3(1.,.7,.2),N.y*.5+.5);
  vec3 c=oro*canto*(.16+.62*dif)+vec3(1.,.36,.08)*df*(1.+F*1.5)*luz;
  c+=vec3(1.,.86,.55)*pow(max(dot(N,H),0.),42.)*.75+vec3(1.,.5,.15)*pow(max(dot(N,HL),0.),18.)*.7*luz;
  c*=.45+.55*clamp(p.y*2.2+.25,0.,1.);
  o=vec4(c,1.);
 }else if(rd.y<0.){vec3 g=ro+rd*(-ro.y/rd.y);float q=length((g-vec3(0.,0.,.1))*vec3(.62,1.,1.));
  float s=exp(-q*q*.75);vec3 c=vec3(1.,.27,.06)*s*(.2+.32*F)*luz*bor;o=vec4(c,max(c.r,s*.25*bor));}
 vec4 a=vec4(0.);float tz=5.45,dt=.082;tz+=dt*h3(vec3(gl_FragCoord.xy,fract(T)));
 for(int i=0;i<30;i++){if(a.a>.97||tz>lim)break;vec3 q=(ro+rd*tz-vec3(0.,base-.03,.22))/alto;
  float f=fuego(q);
  if(f>0.){float d=smoothstep(0.,.05,f)*.42;float k=f*5.2+(.4-q.y)*.55;
   vec3 c=mix(vec3(.86,.1,.02),vec3(1.,.36,.05),smoothstep(.02,.34,k));c=mix(c,vec3(1.,.68,.16),smoothstep(.3,.68,k));c=mix(c,vec3(1.,.93,.66),smoothstep(.68,1.15,k));
   a.rgb+=(1.-a.a)*d*c*1.12;a.a+=(1.-a.a)*d;}
  tz+=dt;}
 o=vec4(a.rgb+o.rgb*(1.-a.a),a.a+o.a*(1.-a.a));
 vec2 c0=vec2(0.,(base+alto*.45-1.42)*.47);float hz=exp(-dot(u-c0,u-c0)*2.4/(.35+F))*(.1+.2*F)*luz*bor;
 o.rgb+=vec3(1.,.25,.05)*hz*(1.-o.a);o.a=max(o.a,hz*.6);
 for(int i=0;i<9;i++){float k=float(i),v=fract(T*(.16+.05*fract(k*.37))+k*.618);
  vec2 s=vec2((fract(k*.754)-.5)*1.1+.12*sin(T*1.3+k*2.),(base-1.42)*.47+.25+v*1.35*(.45+F*.6));
  float b=.006*(1.-v)*step(.12,F);float g=smoothstep(b*2.2,0.,length(u-s))*(1.-v);
  o.rgb+=vec3(1.,.55,.18)*g;o.a=max(o.a,g);}
 gl_FragColor=vec4(o.rgb,clamp(o.a,0.,1.));}`;

export default function Llama({ fuego = 0.5, monedas = 0.6, className = "" }) {
  const ref = useRef(null), meta = useRef({ F: fuego, M: monedas });
  const [va, setVa] = useState(false);
  meta.current = { F: Math.min(1, Math.max(0.08, fuego)), M: Math.min(1, Math.max(0, monedas)) };
  useEffect(() => {
    const cv = ref.current;
    const gl = cv.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: "low-power" });
    if (!gl) return;
    const sh = (tipo, src) => { const s = gl.createShader(tipo); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const p = gl.createProgram();
    gl.attachShader(p, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return;
    gl.useProgram(p);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const a = gl.getAttribLocation(p, "a"); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    const U = Object.fromEntries(["R", "T", "F", "M", "S"].map((k) => [k, gl.getUniformLocation(p, k)]));
    // Con "menos movimiento" en el sistema la llama sigue viva, pero lenta y sin parpadeo. Solo se detiene si la persona lo pide.
    const quieto = llamaQuieta(), suave = matchMedia("(prefers-reduced-motion:reduce)").matches;
    let reloj = 2.4;
    let id = 0, ver = true, vivo = true, antes = 0, escala = 1, lentos = 0;
    const act = { ...meta.current };
    const medir = () => { const r = cv.getBoundingClientRect(), k = Math.max(1.25, Math.min(devicePixelRatio || 1, 2)) * 0.95 * escala; cv.width = Math.max(1, Math.min(440, Math.round(r.width * k))); cv.height = Math.max(1, Math.round(cv.width * (r.height / (r.width || 1)))); gl.viewport(0, 0, cv.width, cv.height); };
    const pintar = () => {
      act.F += (meta.current.F - act.F) * 0.09; act.M += (meta.current.M - act.M) * 0.14;
      gl.uniform2f(U.R, cv.width, cv.height); gl.uniform1f(U.T, reloj % 600); gl.uniform1f(U.S, suave ? 0 : 1); gl.uniform1f(U.F, act.F); gl.uniform1f(U.M, act.M);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    // Hasta 30 cuadros por segundo, solo si se ve. En equipos lentos baja la resolución.
    const paso = (ms) => {
      if (!vivo || !ver || document.hidden) { id = 0; return; }
      id = requestAnimationFrame(paso);
      const d = ms - antes; if (d < 31) return;
      if (antes && d > 70 && d < 2000) { lentos += d > 180 ? 4 : 1; if (lentos > 12 && escala > 0.35) { escala *= 0.75; lentos = 0; medir(); } }
      if (antes) reloj += Math.min(d, 120) / 1000 * (suave ? 0.5 : 1);
      antes = ms; pintar();
    };
    const seguir = () => { if (!id && !quieto && vivo) { antes = 0; id = requestAnimationFrame(paso); } };
    const ro = new ResizeObserver(() => { medir(); pintar(); });
    const io = new IntersectionObserver(([x]) => { ver = x.isIntersecting; if (ver) seguir(); });
    const perdido = (ev) => { ev.preventDefault(); vivo = false; setVa(false); };
    medir(); pintar(); setVa(true); ro.observe(cv); io.observe(cv); seguir();
    document.addEventListener("visibilitychange", seguir); cv.addEventListener("webglcontextlost", perdido);
    cv.repintar = () => { if (quieto) { Object.assign(act, meta.current); pintar(); } };
    return () => { vivo = false; cancelAnimationFrame(id); ro.disconnect(); io.disconnect(); document.removeEventListener("visibilitychange", seguir); cv.removeEventListener("webglcontextlost", perdido); };
  }, []);
  useEffect(() => { ref.current?.repintar?.(); }, [fuego, monedas]);
  return <div className={"fuego " + className} aria-hidden="true"><canvas ref={ref} style={{ opacity: va ? 1 : 0 }} />{!va && <LlamaPlana fuego={fuego} monedas={monedas} />}</div>;
}
