import { getEnvConfig } from './config/env.js'
import { createApp } from './app.js'

const config = getEnvConfig()
const app = createApp()

app.listen(config.port, () => {
  console.log(`[server] E2E Cyber Solutions API listening on http://localhost:${config.port} (${config.nodeEnv})`)
})

