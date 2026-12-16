export const particleVertexShader = /* glsl */ `
  attribute vec3 aTorus;
  attribute vec3 aLaptop;
  attribute vec3 aShield;
  attribute vec3 aWave;
  attribute vec3 aIntroOffset;
  attribute float aRandom;

  uniform float uTime;
  uniform float uMorph;
  uniform float uIntro;
  uniform float uFromIndex;
  uniform float uTargetIndex;
  uniform float uSize;
  uniform float uPixelRatio;
  uniform float uMouseStrength;
  uniform float uReduced;
  uniform vec3 uMouse;

  varying float vNoise;
  varying float vPosMix;
  varying float vAlpha;
  varying float vDepthFade;
  varying float vDepthShade;
  varying float vIntroAlpha;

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

    // Spread particles slightly wider mid-morph so transitions never bunch
    float morphSpread = sin(morph * 3.14159265) * 0.38;
    pos += normalize(pos + vec3(0.0001)) * morphSpread;

    float noise = snoise(pos * 1.05 + vec3(uTime * 0.14));
    float radiusLen = length(pos);
    float breath = noise * 0.03 * radiusLen * (1.0 - uReduced);
    pos += normalize(pos + vec3(0.0001)) * breath;

    // Intro assembly from scattered positions over 1.6s (easeOutExpo)
    pos = mix(pos + aIntroOffset, pos, uIntro);

    vec2 delta = pos.xy - uMouse.xy;
    float distanceToMouse = length(delta);
    float force = (1.0 - smoothstep(0.0, 0.35, distanceToMouse)) * uMouseStrength;
    force *= 0.65 + aRandom * 0.35;
    pos.xy += normalize(delta + vec2(0.0001)) * force * 0.28;

    vec4 mvCenter = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float ptSize = mix(1.5, 2.6, aRandom) * uSize * (6.0 / max(0.5, -mvPosition.z)) * uPixelRatio;
    gl_PointSize = clamp(ptSize, 1.0, 3.0);

    float frontFactor = smoothstep(-0.45, 0.45, mvPosition.z - mvCenter.z);
    vDepthFade = mix(0.25, 1.0, frontFactor);
    vDepthShade = mix(0.68, 1.0, frontFactor);
    vNoise = noise * 0.5 + 0.5;
    vPosMix = clamp(pos.y * 0.24 + pos.x * 0.20 + 0.5, 0.0, 1.0);
    vAlpha = mix(0.24, 0.35, aRandom);
    vIntroAlpha = smoothstep(0.0, 0.45, uIntro);
  }
`

export const particleFragmentShader = /* glsl */ `
  precision highp float;

  uniform float uColorBias;
  uniform float uOpacity;

  varying float vNoise;
  varying float vPosMix;
  varying float vAlpha;
  varying float vDepthFade;
  varying float vDepthShade;
  varying float vIntroAlpha;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float distanceToCenter = length(uv);

    if (distanceToCenter > 0.5) discard;

    float falloff = 1.0 - smoothstep(0.34, 0.5, distanceToCenter);
    float alpha = falloff * vAlpha * vDepthFade * uOpacity * vIntroAlpha;

    if (alpha < 0.005) discard;

    // Saturated palette capped <= 0.85 per channel (70% orange/amber, 30% green)
    vec3 orange = vec3(0.85, 0.3534, 0.0867);     // #FF6A1A scaled <= 0.85
    vec3 amber = vec3(0.85, 0.5400, 0.3067);      // #FFA25C scaled <= 0.85
    vec3 green = vec3(0.1333, 0.8392, 0.4353);    // #22D66F
    vec3 deepGreen = vec3(0.0549, 0.5608, 0.2902);// #0E8F4A

    vec3 warmColor = mix(orange, amber, smoothstep(0.2, 0.8, vNoise));
    vec3 greenColor = mix(deepGreen, green, smoothstep(0.2, 0.8, vPosMix));

    float blendField = clamp(vNoise * 0.65 + vPosMix * 0.35, 0.0, 1.0);
    float greenThreshold = mix(0.54, 0.44, clamp(uColorBias, 0.0, 1.0));
    float greenMask = smoothstep(greenThreshold, greenThreshold + 0.12, blendField);

    vec3 color = mix(warmColor, greenColor, greenMask);
    color *= vDepthShade;
    color = min(color, vec3(0.9));

    gl_FragColor = vec4(color, alpha);
  }
`
