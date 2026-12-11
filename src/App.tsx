import React from 'react'
import { Route, Switch, useLocation } from 'wouter'
import { ThemeProvider } from '@/components/ThemeProvider'
import { Layout } from '@/components/Layout'
import Editor from '@/pages/Editor'
import Badges from '@/pages/Badges'
import Preview from '@/pages/Preview'
import Export from '@/pages/Export'
import type { ReadmeConfig } from '@/types'
import { getDefaultConfig } from '@/utils/readme'

export default function App() {
  const [config, setConfig] = React.useState<ReadmeConfig>(getDefaultConfig())
  const [location] = useLocation()

  return (
    <ThemeProvider>
      <Layout>
        <Switch location={location}>
          <Route path="/">
            <Editor config={config} onConfigChange={setConfig} />
          </Route>
          <Route path="/badges">
            <Badges config={config} onConfigChange={setConfig} />
          </Route>
          <Route path="/preview">
            <Preview config={config} />
          </Route>
          <Route path="/export">
            <Export config={config} />
          </Route>
        </Switch>
      </Layout>
    </ThemeProvider>
  )
}
