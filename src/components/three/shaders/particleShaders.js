export const particleVertexShader = /* glsl */ `
  attribute vec3 aTorus;
  attribute vec3 aLaptop;
  attribute vec3 aShield;
  attribute vec3 aWave;
  attribute float aRandom;

  uniform float uTime;
  uniform float uMorph;
  uniform float uFromIndex;
  uniform float uTargetIndex;
  uniform float uSize;
  uniform float uPixelRatio;
  uniform float uMouseStrength;
  uniform float uReduced;
  uniform vec3 uMouse;

  varying float vNoise;
  varying float vAlpha;

  vec3 mod289(vec3 x) {
    return x - floor(x * (1.0 / 289.0)) * 289.0;
  }

  vec4 mod289(vec4 x) {
    return x - floor(x * (1.0 / 289.0)) * 289.0;
  }

  vec4 permute(vec4 x) {
    return mod289(((x * 34.0) + 1.0) * x);
  }

  vec4 taylorInvSqrt(vec4 r) {
    return 1.79284291400159 - 0.85373472095314 * r;
  }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

    vec3 i = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);

    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);

    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;

    i = mod289(i);
    vec4 p = permute(
      permute(
        permute(i.z + vec4(0.0, i1.z, i2.z, 1.0))
        + i.y + vec4(0.0, i1.y, i2.y, 1.0)
      )
      + i.x + vec4(0.0, i1.x, i2.x, 1.0)
    );

    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;

    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);

    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);

    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);

    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));

    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);

    vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
    p0 *= norm.x;
    p1 *= norm.y;
    p2 *= norm.z;
    p3 *= norm.w;

    vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
  }

  vec3 targetPosition(float index) {
    if (index < 0.5) return position;
    if (index < 1.5) return aTorus;
    if (index < 2.5) return aLaptop;
    if (index < 3.5) return aShield;
    return aWave;
  }

  void main() {
    vec3 from = targetPosition(uFromIndex);
    vec3 to = targetPosition(uTargetIndex);
    float morph = smoothstep(0.0, 1.0, uMorph);
    vec3 pos = mix(from, to, morph);

    float noise = snoise(pos * 0.42 + vec3(uTime * 0.075));
    float breathing = sin(uTime * 0.65 + aRandom * 6.2831853) * 0.5 + 0.5;
    float motion = (noise * 0.12 + breathing * 0.035) * (1.0 - uReduced);
    pos += normalize(pos + vec3(0.0001)) * motion;

    vec2 delta = pos.xy - uMouse.xy;
    float distanceToMouse = length(delta);
    float force = (1.0 - smoothstep(0.0, 1.85, distanceToMouse)) * uMouseStrength;
    force *= 0.55 + aRandom * 0.45;
    pos.xy += normalize(delta + vec2(0.0001)) * force * 0.9;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = uSize * uPixelRatio * (8.0 / max(0.1, -mvPosition.z)) * (0.7 + aRandom * 0.65);

    vNoise = noise * 0.5 + 0.5;
    vAlpha = 0.55 + aRandom * 0.45;
  }
`

export const particleFragmentShader = /* glsl */ `
  precision highp float;

  uniform float uColorBias;

  varying float vNoise;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float distanceToCenter = length(uv);

    if (distanceToCenter > 0.5) discard;

    float halo = 1.0 - smoothstep(0.08, 0.5, distanceToCenter);
    float core = 1.0 - smoothstep(0.0, 0.17, distanceToCenter);
    float alpha = (halo * 0.52 + core * 0.68) * vAlpha;

    if (alpha < 0.01) discard;

    vec3 orange = vec3(1.0, 0.4157, 0.1020);
    vec3 amber = vec3(1.0, 0.7216, 0.2196);
    vec3 green = vec3(0.1333, 0.8392, 0.4353);

    vec3 warm = mix(orange, amber, smoothstep(0.12, 0.64, vNoise));
    vec3 cool = mix(amber, green, smoothstep(0.34, 0.94, vNoise));
    vec3 color = mix(warm, cool, uColorBias);

    gl_FragColor = vec4(color * (0.78 + core * 0.55), alpha);
  }
`
