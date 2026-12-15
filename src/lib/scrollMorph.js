export const SHAPES = ['sphere', 'torus-knot', 'laptop-screen', 'shield-lock', 'wave-field']

export const PALETTES = [0, 1, 0.5, 0, 1]

export const morphState = {
  fromIndex: 0,
  targetIndex: 1,
  morph: 0,
  palette: 0,
  progress: 0,
}

export function setMorphFromProgress(progress) {
  const p = Math.min(1, Math.max(0, progress))
  const scaled = p * (SHAPES.length - 1)
  const fromIndex = Math.min(SHAPES.length - 2, Math.floor(scaled))
  const targetIndex = fromIndex + 1
  const morph = scaled - fromIndex

  morphState.fromIndex = fromIndex
  morphState.targetIndex = targetIndex
  morphState.morph = morph
  morphState.palette =
    PALETTES[fromIndex] + (PALETTES[targetIndex] - PALETTES[fromIndex]) * morph
  morphState.progress = p
}

export function resetMorph() {
  morphState.fromIndex = 0
  morphState.targetIndex = 1
  morphState.morph = 0
  morphState.palette = 0
  morphState.progress = 0
}
