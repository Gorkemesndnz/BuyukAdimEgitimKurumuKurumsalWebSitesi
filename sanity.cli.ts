/**
* This configuration file lets you run `$ sanity [command]` in this folder
* Go to https://www.sanity.io/docs/cli to learn more.
**/
import { defineCliConfig } from 'sanity/cli'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'e0rofbxh'
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'

export default defineCliConfig({
  api: {projectId, dataset},
  studioHost: 'buyukadim',
  typegen: {
    enabled: true,
    path: './src/**/*.{ts,tsx}',
    schema: './schema.json',
    generates: './src/sanity.types.ts',
    overloadClientMethods: true,
  },
})
