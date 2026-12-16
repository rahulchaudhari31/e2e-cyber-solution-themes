export function apiNotFoundHandler(req, res) {
  res.status(404).json({
    ok: false,
    error: {
      code: 'NOT_FOUND',
      message: `API route ${req.method} ${req.originalUrl} not found.`,
    },
  })
}

export function errorHandler(err, _req, res, _next) {
  if (err.type === 'entity.too.large') {
    return res.status(413).json({
      ok: false,
      error: {
        code: 'PAYLOAD_TOO_LARGE',
        message: 'Request payload exceeds the 10kb limit.',
      },
    })
  }

  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      ok: false,
      error: {
        code: 'INVALID_JSON',
        message: 'Malformed JSON in request body.',
      },
    })
  }

  if (err.code === 'CORS_ORIGIN_DENIED') {
    return res.status(403).json({
      ok: false,
      error: {
        code: 'CORS_DENIED',
        message: err.message,
      },
    })
  }

  const statusCode = err.statusCode || err.status || 500
  const code = err.code || (statusCode >= 500 ? 'INTERNAL_ERROR' : 'REQUEST_ERROR')
  const message =
    statusCode >= 500 && process.env.NODE_ENV === 'production' && !err.expose
      ? 'Something went wrong on our side. Please try again or call 0121 271 0369.'
      : err.message || 'An unexpected error occurred.'

  if (statusCode >= 500 && process.env.NODE_ENV !== 'test') {
    console.error(`[server] ${code}:`, err.cause || err)
  }

  return res.status(statusCode).json({
    ok: false,
    error: {
      code,
      message,
      ...(err.fallbackSaved ? { fallbackSaved: true } : {}),
    },
  })
}

