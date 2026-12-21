import { spawn } from 'node:child_process'
import { createServer } from 'node:net'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

let serverProcess
let baseUrl

async function getAvailablePort() {
  const server = createServer()

  await new Promise((resolve, reject) => {
    server.once('error', reject)
    server.listen(0, '127.0.0.1', resolve)
  })

  const { port } = server.address()
  await new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()))
  })

  return port
}

async function waitForServer(url) {
  const deadline = Date.now() + 30_000

  while (Date.now() < deadline) {
    if (serverProcess.exitCode !== null) {
      throw new Error(
        `O servidor encerrou antes de ficar pronto (código ${serverProcess.exitCode}).`,
      )
    }

    try {
      await fetch(url)
      return
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250))
    }
  }

  throw new Error('O servidor não ficou pronto dentro do tempo limite.')
}

beforeAll(async () => {
  const port = await getAvailablePort()
  baseUrl = `http://127.0.0.1:${port}`
  serverProcess = spawn(
    process.execPath,
    ['node_modules/next/dist/bin/next', 'start', '--hostname', '127.0.0.1', '--port', String(port)],
    { stdio: 'ignore' },
  )

  await waitForServer(baseUrl)
})

afterAll(async () => {
  if (!serverProcess || serverProcess.exitCode !== null) return

  await new Promise((resolve) => {
    serverProcess.once('exit', resolve)
    serverProcess.kill('SIGTERM')
  })
})

describe('aplicação em produção', () => {
  it('retorna 200 na home e exibe “Em Construção”', async () => {
    const response = await fetch(baseUrl)
    const html = await response.text()

    expect(response.status).toBe(200)
    expect(html).toMatch(/<h1[^>]*>Em Construção<\/h1>/)
  })

  it('retorna 404 para um endereço inexistente', async () => {
    const response = await fetch(`${baseUrl}/endereco-que-nao-existe`)

    expect(response.status).toBe(404)
  })
})
