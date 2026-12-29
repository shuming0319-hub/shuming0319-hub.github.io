import { useEffect, useState } from 'react'
import { T, useLanguage } from '../language'
import { PageLink, usePage } from '../navigation'
import { Image } from './Image'
import { StopLinks } from './PageLinks'

export function Header() {
  const { language, setLanguage } = useLanguage()
  const page = usePage()
  const [over, setOver] = useState(false) // the page has moved under the menu

  useEffect(() => {
    const check = () => setOver(scrollY > 8)
    check()
    addEventListener('scroll', check, { passive: true })
    return () => removeEventListener('scroll', check)
  }, [])

  return (
    <header className={over ? 'bar over' : 'bar'}>
      <div className="in menu">
        <nav aria-label="Main">
          <PageLink to="home">
            <Image name="memoji-chin.png" alt="" />
            <T en="Ming’s Portfolio" zh="舒茗的作品集" />
          </PageLink>
          <PageLink to="about">
            <T en="About me" zh="关于我" />
          </PageLink>
          <PageLink to="home" section="exp">
            <T en="My experience" zh="我的经历" />
          </PageLink>
          <PageLink to="hi">
            <T en="Say hi" zh="打个招呼" />
          </PageLink>
        </nav>
        <div className="lang" role="group" aria-label="Language / 语言">
          <button lang="en" aria-pressed={language === 'en'} onClick={() => setLanguage('en')}>
            EN
          </button>
          <button lang="zh-CN" aria-pressed={language === 'zh'} onClick={() => setLanguage('zh')}>
            中文
          </button>
        </div>
      </div>
      {page !== 'home' && <StopLinks />}
    </header>
  )
}
