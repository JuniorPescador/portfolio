// Ashima / Stefan Gustavson 3D simplex noise (MIT).
const noise = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);
  const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));
  vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);
  vec3 l=1.0-g;
  vec3 i1=min(g.xyz,l.zxy);
  vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;
  vec3 x2=x0-i2+C.yyy;
  vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;
  vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z);
  vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;
  vec4 y=y_*ns.x+ns.yyyy;
  vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);
  vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;
  vec4 s1=floor(b1)*2.0+1.0;
  vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;
  vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);
  vec3 p1=vec3(a0.zw,h.y);
  vec3 p2=vec3(a1.xy,h.z);
  vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);
  m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
`;

export const blobVertex = /* glsl */ `
uniform float uTime;
uniform float uAmp;
uniform float uFreq;
uniform vec2 uMouse;
varying vec3 vNormal;
varying vec3 vViewDir;
varying float vDisp;
${noise}

float displace(vec3 p){
  float t = uTime * 0.35;
  float n = snoise(p * uFreq + vec3(t, t * 0.8, -t * 0.6));
  float n2 = snoise(p * uFreq * 2.3 - vec3(t * 1.3)) * 0.35;
  // mouse pulls a soft bulge towards the pointer
  vec3 m = normalize(vec3(uMouse * 1.2, 1.0));
  float pull = pow(max(dot(normalize(p), m), 0.0), 6.0) * 0.35;
  return (n + n2) * uAmp + pull;
}

void main(){
  vec3 p = position;
  float d = displace(p);
  vec3 displaced = p + normal * d;

  // recompute the normal with two tangent samples
  vec3 tangent = normalize(cross(normal, vec3(0.0, 1.0, 0.0)) + 0.0001);
  vec3 bitangent = normalize(cross(normal, tangent));
  float e = 0.01;
  vec3 pt = p + tangent * e;
  vec3 pb = p + bitangent * e;
  vec3 dt = pt + normalize(pt) * displace(pt);
  vec3 db = pb + normalize(pb) * displace(pb);
  vec3 n = normalize(cross(dt - displaced, db - displaced));

  vDisp = d;
  vNormal = normalize(normalMatrix * n);
  vec4 mv = modelViewMatrix * vec4(displaced, 1.0);
  vViewDir = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}
`;

export const blobFragment = /* glsl */ `
uniform float uTime;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uColorC;
varying vec3 vNormal;
varying vec3 vViewDir;
varying float vDisp;

void main(){
  float fres = pow(1.0 - max(dot(normalize(vNormal), normalize(vViewDir)), 0.0), 2.4);
  // iridescent bands driven by displacement
  float band = 0.5 + 0.5 * sin(vDisp * 14.0 + uTime * 0.8);
  vec3 iri = mix(uColorA, uColorB, band);
  iri = mix(iri, uColorC, smoothstep(0.15, 0.5, vDisp));

  vec3 base = vec3(0.01, 0.01, 0.02);
  vec3 col = base + iri * (fres * 1.6) + iri * 0.06;
  // thin bright rim for bloom to catch
  col += vec3(1.0) * pow(fres, 6.0) * 0.6;
  gl_FragColor = vec4(col, 1.0);
}
`;

export const pointsVertex = /* glsl */ `
uniform float uTime;
uniform float uPixelRatio;
uniform float uSize;
attribute float aRand;
varying float vAlpha;
void main(){
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  float twinkle = 0.55 + 0.45 * sin(uTime * (1.0 + aRand * 2.0) + aRand * 40.0);
  vAlpha = twinkle;
  gl_PointSize = uSize * uPixelRatio * (0.6 + aRand) * (1.0 / -mv.z);
  gl_Position = projectionMatrix * mv;
}
`;

export const pointsFragment = /* glsl */ `
uniform vec3 uColor;
varying float vAlpha;
void main(){
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d);
  a = pow(a, 2.0);
  gl_FragColor = vec4(uColor * 1.6, a * vAlpha);
}
`;

// Lines carry a 0→1 "progress" per vertex so a pulse can travel along each edge.
export const linesVertex = /* glsl */ `
attribute float aProgress;
attribute float aSeed;
varying float vProgress;
varying float vSeed;
void main(){
  vProgress = aProgress;
  vSeed = aSeed;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

export const linesFragment = /* glsl */ `
uniform float uTime;
uniform vec3 uColor;
uniform vec3 uPulse;
uniform float uOpacity;
varying float vProgress;
varying float vSeed;
void main(){
  float speed = 0.25 + vSeed * 0.5;
  float head = fract(uTime * speed + vSeed * 10.0);
  float pulse = smoothstep(0.12, 0.0, abs(vProgress - head));
  // only some edges fire at any time
  float firing = step(0.72, fract(vSeed * 91.7 + floor(uTime * speed + vSeed * 10.0) * 0.37));
  vec3 col = uColor * uOpacity + uPulse * pulse * firing * 2.2;
  float a = uOpacity + pulse * firing;
  gl_FragColor = vec4(col, a);
}
`;
