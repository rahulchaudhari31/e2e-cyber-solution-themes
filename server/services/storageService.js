import crypto from 'node:crypto'
import fs from 'node:fs/promises'
import path from 'node:path'
import { getEnvConfig } from '../config/env.js'

/**
 * Simple storage adapter for enquiries & newsletter subscriptions.
 *
 * Swap this JSON implementation for a MongoDB/Mongoose repository later by
 * preserving the three async methods below:
 *   - saveEnquiry(entry)
 *   - updateEnquiry(id, patch)
 *   - listEnquiries(filter)
 */
class JsonEnquiryStorage {
  constructor(resolveFilePath) {
    this.resolveFilePath = resolveFilePath
    this.writeQueue = Promise.resolve()
  }

  async #ensureFile(filePath) {
    await fs.mkdir(path.dirname(filePath), { recursive: true })
    try {
      await fs.access(filePath)
    } catch {
      await fs.writeFile(filePath, '[]\n', 'utf8')
    }
  }

  async #readAll(filePath) {
    await this.#ensureFile(filePath)
    const raw = await fs.readFile(filePath, 'utf8')
    if (!raw.trim()) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  }

  async #withWriteLock(task) {
    const run = this.writeQueue.then(task, task)
    this.writeQueue = run.catch(() => {})
    return run
  }

  async saveEnquiry(entry) {
    const filePath = this.resolveFilePath()
    return this.#withWriteLock(async () => {
      const records = await this.#readAll(filePath)
      const record = {
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        deliveryStatus: 'pending',
        ...entry,
      }
      records.push(record)
      await fs.writeFile(filePath, `${JSON.stringify(records, null, 2)}\n`, 'utf8')
      return record
    })
  }

  async updateEnquiry(id, patch) {
    const filePath = this.resolveFilePath()
    return this.#withWriteLock(async () => {
      const records = await this.#readAll(filePath)
      const index = records.findIndex((item) => item.id === id)
      if (index === -1) return null
      records[index] = {
        ...records[index],
        ...patch,
        updatedAt: new Date().toISOString(),
      }
      await fs.writeFile(filePath, `${JSON.stringify(records, null, 2)}\n`, 'utf8')
      return records[index]
    })
  }

  async listEnquiries({ type } = {}) {
    const filePath = this.resolveFilePath()
    const records = await this.#readAll(filePath)
    if (!type) return records
    return records.filter((item) => item.type === type)
  }
}

export const storageService = new JsonEnquiryStorage(() => getEnvConfig().enquiriesFile)
