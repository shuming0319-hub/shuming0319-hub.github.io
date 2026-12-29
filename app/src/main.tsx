import { createRoot } from 'react-dom/client'
import { App } from './App'
import { LanguageProvider } from './language'
import './styles/fonts.css'
import './styles/base.css'
import './styles/header.css'
import './styles/home.css'
import './styles/case-study.css'
import './styles/footer.css'
import './styles/back-to-top.css'
import './styles/lettering.css'
import './styles/photos.css'
import './styles/about.css'
import './styles/small-screens.css'

createRoot(document.getElementById('root')!).render(
  <LanguageProvider>
    <App />
  </LanguageProvider>,
)
