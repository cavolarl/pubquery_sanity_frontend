import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: '5ktxsesc',
    dataset: 'production'
  },
  deployment: {
    appId: 'ovkp0ydj10u775wx09xjuzj9',
    /**
     * Enable auto-updates for studios.
     * Learn more at https://www.sanity.io/docs/cli#auto-updates
     */
    autoUpdates: true,
  }
})
