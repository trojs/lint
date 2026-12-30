/* @ts-self-types="../../types/rules/promise.d.ts" */
import promisePlugin from 'eslint-plugin-promise'

/** @type {Record<string, unknown>} */
const rules = {
  ...promisePlugin.configs['flat/recommended'].rules
}

export default rules
