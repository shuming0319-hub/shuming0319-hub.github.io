import { useState } from 'react'
import { T } from '../language'
import { PageLink } from '../navigation'
import { Image } from './Image'

const email = 'shuming0319@outlook.com'
const wechat = 'sisuceoe'

function CopyButton({ text }: { text: string }) {
  const [state, setState] = useState<'ready' | 'copied' | 'failed'>('ready')
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setState('copied')
    } catch {
      setState('failed')
    }
    setTimeout(() => setState('ready'), 1600)
  }
  return (
    <button onClick={copy}>
      {state === 'ready' && <T en="Copy" zh="复制" />}
      {state === 'copied' && <T en="Copied" zh="已复制" />}
      {state === 'failed' && <T en="Select to copy" zh="请手动复制" />}
    </button>
  )
}

export function Footer({ home, onAgain }: { home: boolean; onAgain: () => void }) {
  return (
    <footer id="hi">
      <div className="in">
        <div className="hi">
          <div>
            <h2>
              <T en="Say hi" zh="打个招呼" />
              <Image name="memoji-hi.png" alt="" />
            </h2>
            <p className="kept">
              <T en="Still here? I think it’s time to get to know you." zh="还在看？那我也该认识一下你了。" />
            </p>
          </div>
          <ul>
            <li>
              <span>Ming Shu 舒茗</span>
            </li>
            <li>
              <a href={`mailto:${email}`}>{email}</a>
              <CopyButton text={email} />
            </li>
            <li>
              <span>
                <T en="WeChat" zh="微信" />: {wechat}
              </span>
              <CopyButton text={wechat} />
            </li>
            <li>
              <a href="https://www.linkedin.com/in/ming-shu-836a232a0/">LinkedIn</a>
            </li>
          </ul>
        </div>
        {home && (
          <p id="again">
            <PageLink to="home" onClick={onAgain}>
              <T
                en="You can’t scroll the same river twice. (Try it ↑)"
                zh="人不能两次划过同一条河。（试试看 ↑）"
              />
            </PageLink>
          </p>
        )}
      </div>
    </footer>
  )
}
