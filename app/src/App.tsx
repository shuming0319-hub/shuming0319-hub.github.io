import { useCallback, useEffect, useRef } from 'react'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { useLanguage } from './language'
import { NavigationProvider, useNavigation, type Page } from './navigation'
import { About } from './pages/About'
import { Cozey } from './pages/Cozey'
import { Hobbies } from './pages/Hobbies'
import { Home } from './pages/Home'
import { Insta360 } from './pages/Insta360'
import { River, type RiverHandle } from './river/River'

const views: Record<Page, () => React.JSX.Element> = {
  home: Home,
  about: About,
  insta360: Insta360,
  cozey: Cozey,
  hobbies: Hobbies,
}

export function App() {
  const river = useRef<RiverHandle>(null)
  const redrawRiver = useCallback(() => river.current?.redraw(), [])
  const navigation = useNavigation(redrawRiver)
  const { language } = useLanguage()
  const { page } = navigation
  const View = views[page]

  // The words change length, so the river has to find its way round them again.
  useEffect(redrawRiver, [language, redrawRiver])

  return (
    <NavigationProvider value={navigation}>
      <main id="top">
        <Header />
        <River ref={river} />
        <div className="view" data-view={page} tabIndex={-1} key={page}>
          <View />
        </div>
        <Footer home={page === 'home'} onAgain={() => river.current?.newWater()} />
      </main>
    </NavigationProvider>
  )
}
