import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { ESLint } from 'eslint'
import { builtinRules } from 'eslint/use-at-your-own-risk'
import config, { plugins, rules } from '../src/index.js'

const pluginNames = Object.keys(plugins)

const findRule = (name) => {
  const pluginName = pluginNames.find((prefix) => name.startsWith(`${prefix}/`))
  return pluginName
    ? plugins[pluginName].rules[name.slice(pluginName.length + 1)]
    : builtinRules.get(name)
}

describe('Lint rules', () => {
  it('Only configures rules that exist in the installed plugins', () => {
    const missing = Object.keys(rules.all).filter((name) => !findRule(name))
    assert.deepEqual(missing, [])
  })

  it('Can be used as an eslint config', async () => {
    const eslint = new ESLint({
      overrideConfigFile: true,
      overrideConfig: config
    })
    const [result] = await eslint.lintText('var example = 1;\n', { filePath: 'src/example.js' })
    const ruleIds = result.messages.map(({ ruleId }) => ruleId)

    assert.equal(result.fatalErrorCount, 0)
    assert.ok(ruleIds.includes('no-var'))
    assert.ok(ruleIds.includes('@stylistic/semi'))
  })
})
