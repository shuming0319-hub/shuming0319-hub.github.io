import { T, useLanguage } from '../language'
import { PageLink } from '../navigation'
import { Image } from './Image'

export function Header() {
  const { language, setLanguage } = useLanguage()
  return (
    <header className="bar">
      <div className="in">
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
    </header>
  )
}
