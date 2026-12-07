import { test } from 'node:test'
import assert from 'node:assert/strict'
import { projects } from '../src/data/projects.ts'

test('project names are unique and content is present', () => {
  assert.ok(projects.length > 0)
  assert.equal(new Set(projects.map(project => project.name)).size, projects.length)
  for (const project of projects) {
    assert.ok(project.name.trim())
    assert.ok(project.description.trim())
    assert.ok(project.icon)
  }
})

test('project links use HTTPS without embedded credentials', () => {
  for (const project of projects) {
    const url = new URL(project.url)
    assert.equal(url.protocol, 'https:')
    assert.equal(url.username, '')
    assert.equal(url.password, '')
  }
})
