const TAU = Math.PI * 2

function createRandom(seed = 1337) {
  let value = seed >>> 0
  return () => {
    value = (value + 0x6d2b79f5) >>> 0
    let t = value
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function write(out, index, x, y, z) {
  const offset = index * 3
  out[offset] = x
  out[offset + 1] = y
  out[offset + 2] = z
}

function normalize(x, y, z) {
  const length = Math.hypot(x, y, z) || 1
  return [x / length, y / length, z / length]
}

function buildSphere(count, random) {
  const out = new Float32Array(count * 3)
  const goldenAngle = Math.PI * (3 - Math.sqrt(5))

  for (let i = 0; i < count; i += 1) {
    const y = 1 - (i / Math.max(1, count - 1)) * 2
    const radius = Math.sqrt(Math.max(0, 1 - y * y))
    const theta = i * goldenAngle
    const shellRadius = 1.35 + random() * 0.1
    write(
      out,
      i,
      Math.cos(theta) * radius * shellRadius,
      y * shellRadius,
      Math.sin(theta) * radius * shellRadius,
    )
  }

  return out
}

function buildTorusKnot(count, random) {
  const out = new Float32Array(count * 3)
  const p = 2
  const q = 3
  const scale = 0.88

  for (let i = 0; i < count; i += 1) {
    const u = (i / count) * TAU * p
    const qu = (q * u) / p
    const cosU = Math.cos(u)
    const sinU = Math.sin(u)
    const cosQu = Math.cos(qu)
    const sinQu = Math.sin(qu)
    const radius = 2 + cosQu
    const derivative = -(q / p) * sinQu

    const cx = scale * radius * cosU
    const cy = scale * radius * sinU
    const cz = scale * sinQu * 1.35

    const [tx, ty, tz] = normalize(
      scale * (derivative * cosU - radius * sinU),
      scale * (derivative * sinU + radius * cosU),
      scale * (q / p) * cosQu * 1.35,
    )

    let [nx, ny, nz] = normalize(-tz, 0, tx)
    if (!Number.isFinite(nx) || Math.hypot(nx, ny, nz) < 0.1) [nx, ny, nz] = [1, 0, 0]

    const bx = ty * nz - tz * ny
    const by = tz * nx - tx * nz
    const bz = tx * ny - ty * nx
    const angle = random() * TAU
    const tube = 0.16 + random() * 0.24
    const cosA = Math.cos(angle) * tube
    const sinA = Math.sin(angle) * tube

    write(
      out,
      i,
      cx + cosA * nx + sinA * bx,
      cy + cosA * ny + sinA * by,
      cz + cosA * nz + sinA * bz,
    )
  }

  return out
}

function buildLaptop(count, random) {
  const out = new Float32Array(count * 3)
  const columns = Math.ceil(Math.sqrt(count * 1.6))
  const rows = Math.ceil(count / columns)

  for (let i = 0; i < count; i += 1) {
    const column = i % columns
    const row = Math.floor(i / columns)
    const u = column / Math.max(1, columns - 1)
    const v = row / Math.max(1, rows - 1)
    const edge = u < 0.025 || u > 0.975 || v < 0.025 || v > 0.975
    const x = (u - 0.5) * 5.8
    const y = (v - 0.5) * 3.4
    const z = edge ? -0.18 : Math.sin(u * Math.PI * 3) * 0.06

    write(out, i, x, y, z + (random() - 0.5) * 0.035)
  }

  return out
}

function shieldWidth(y) {
  if (y > -0.55) return 2.1
  return Math.max(0.06, 2.1 * ((y + 2.45) / 1.9))
}

function buildShield(count, random) {
  const out = new Float32Array(count * 3)

  for (let i = 0; i < count; i += 1) {
    const selector = random()

    if (selector < 0.36) {
      const y = -2.42 + random() * 4.32
      const side = random() < 0.5 ? -1 : 1
      write(out, i, side * shieldWidth(y), y, (random() - 0.5) * 0.12)
      continue
    }

    if (selector < 0.74) {
      const y = -2.32 + random() * 4.12
      const x = (random() * 2 - 1) * shieldWidth(y) * 0.96
      write(out, i, x, y, (random() - 0.5) * 0.14)
      continue
    }

    if (random() < 0.58) {
      const x = (random() * 2 - 1) * 0.88
      const y = -1.15 + random() * 0.88
      const insideKeyhole = Math.abs(x) < 0.22 && y < -0.68 && y > -1.04
      write(out, i, x, y, insideKeyhole ? 0.28 : 0.38)
    } else {
      const angle = Math.PI * (0.08 + random() * 0.84)
      const x = Math.cos(angle) * 0.72
      const y = -0.26 + Math.sin(angle) * 0.76
      write(out, i, x, y, 0.38)
    }
  }

  return out
}

function buildWave(count, random) {
  const out = new Float32Array(count * 3)
  const columns = Math.ceil(Math.sqrt(count * 1.9))
  const rows = Math.ceil(count / columns)

  for (let i = 0; i < count; i += 1) {
    const column = i % columns
    const row = Math.floor(i / columns)
    const x = (column / Math.max(1, columns - 1) - 0.5) * 9.2
    const y = (row / Math.max(1, rows - 1) - 0.5) * 5.0
    const z = Math.sin(x * 1.1) * 0.48 + Math.cos(y * 1.7) * 0.28

    write(out, i, x, y, z + (random() - 0.5) * 0.05)
  }

  return out
}

function buildIntroOffset(count, random) {
  const out = new Float32Array(count * 3)

  for (let i = 0; i < count; i += 1) {
    const theta = random() * TAU
    const phi = Math.acos(2 * random() - 1)
    const dist = 2.0 + random() * 3.0
    write(
      out,
      i,
      Math.sin(phi) * Math.cos(theta) * dist,
      Math.cos(phi) * dist,
      Math.sin(phi) * Math.sin(theta) * dist,
    )
  }

  return out
}

export function createShapeTargets(count) {
  const random = createRandom(0x5eed)

  return {
    sphere: buildSphere(count, random),
    torus: buildTorusKnot(count, random),
    laptop: buildLaptop(count, random),
    shield: buildShield(count, random),
    wave: buildWave(count, random),
    introOffset: buildIntroOffset(count, random),
    random: Float32Array.from({ length: count }, () => random()),
  }
}
