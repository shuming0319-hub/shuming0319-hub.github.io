import { useState } from 'react'
import { Handwriting } from '../components/Handwriting'
import { BackLinks, NextLinks } from '../components/PageLinks'
import { Photos } from '../components/Photos'
import { T } from '../language'

const traits = [
  {
    id: 'warm',
    word: <T en="Warm." zh="有温度。" />,
    line: <Handwriting en="If it moves me, I can’t keep it to myself." zh="被打动了，就忍不住想分享给你。" />,
  },
  {
    id: 'driven',
    word: <T en="Driven." zh="有冲劲。" />,
    line: <Handwriting en="Fix it first. Feel it later." zh="先解决问题，情绪晚点再说。" />,
  },
  {
    id: 'adventurous',
    word: <T en="Adventurous." zh="爱探险。" />,
    line: (
      <>
        “You have the whole world wrapped up in your hands.”
        <small className="src">
          <T
            en="My lyric of 2026: Great Big Bundle of Love, Brenton Wood"
            zh="我的 2026 年度歌词：Great Big Bundle of Love，Brenton Wood"
          />
        </small>
      </>
    ),
  },
]

/** Three words. Click one and Ming's own line appears below; one is open at a time. */
function Traits() {
  const [open, setOpen] = useState('')
  return (
    <div className="tri">
      <div className="words">
        {traits.map(({ id, word }) => (
          <button
            key={id}
            aria-expanded={open === id}
            aria-controls={`trait-${id}`}
            onClick={() => setOpen(open === id ? '' : id)}
          >
            {word}
          </button>
        ))}
      </div>
      <div className="says" aria-live="polite">
        {traits.map(({ id, line }) => (
          <p key={id} id={`trait-${id}`} className={open === id ? 'hand on' : 'hand'}>
            {line}
          </p>
        ))}
      </div>
    </div>
  )
}

export function About() {
  return (
    <>
      <BackLinks />
      <section>
        <div className="in row r" data-s="r">
          <div className="txt story">
            <h2>
              <T
                en="My first content strategy was a random bus"
                zh={
                  <>
                    我的第一个内容策略，
                    <wbr />
                    是随便上一辆公交
                  </>
                }
              />
            </h2>
            <p>
              <T en="In middle school, I moved to a new city." zh="初中时，我转学去了外地。" />
            </p>
            <p>
              <T
                en="On weekends I’d pick a random bus line, bring my camera, and ride with no plan. The photos were a comfort."
                zh="周末我常随便选一条公交线，带着相机漫无目的地逛。那些照片，是一种安慰。"
              />
            </p>
            <p>
              <T
                en="Taking photos got me away from the pressure of school. It gave me a reason to explore, and to go looking for good things. The more anchors I had, and the more connected I was to the world, the richer the journey became."
                zh="拍照让我暂时逃开学业的压力，也给了我一个理由去探索，去主动发现美好。生活里的锚点多了，和世界的链接多了，人生的旅程也就更丰富美好。"
              />
            </p>
            <p>
              <T
                en="So that’s how I work now: I find out what people need, then do my best to give it to them."
                zh="现在我也这样工作：去发现人们需要什么，然后努力满足它。"
              />
            </p>
            <p className="who sub">
              <i>
                <T en="My passion" zh="我的热情" />
              </i>
            </p>
            <p className="hand pas">
              <Handwriting en="Connecting with the world, and the people in it." zh="与世界和人产生链接。" />
            </p>
          </div>
          <div className="art">
            <div className="me">
              <Photos
                photos={[['me.jpg', 'Ming on a beach in a white shirt, holding a film camera over one eye']]}
              />
              <svg className="bub" viewBox="0 0 104 70" aria-hidden="true">
                <path d="M22 30C24 10 46 3 66 5 90 7 101 20 99 36 97 55 76 64 56 62 40 61 28 54 24 44L3 45Z" />
                <text x="42" y="43">
                  hi
                </text>
              </svg>
            </div>
            <Traits />
          </div>
        </div>
      </section>

      <section className="posts">
        <div className="in" data-s="m">
          <div className="duo last">
            <div className="sea">
              <Photos
                photos={[
                  [
                    'sea2.jpg',
                    'Ming lying on the grass above the sea with arms stretched out and a camera alongside',
                  ],
                ]}
              />
            </div>
            <div>
              <dl className="facts">
                <div>
                  <dt>
                    <T en="Studied" zh="教育" />
                  </dt>
                  <dd>
                    <T
                      en="Master’s in Marketing, Concordia University, Montreal, finishing February 2027."
                      zh="康考迪亚大学市场营销硕士（蒙特利尔，2027 年 2 月毕业）"
                    />
                    <span className="gap">
                      <T
                        en="BA in Chinese Language with a journalism minor, Jinan University, Guangzhou."
                        zh="暨南大学汉语言学士，辅修新闻学（广州）"
                      />
                    </span>
                  </dd>
                </div>
                <div>
                  <dt>
                    <T en="Speaks" zh="语言" />
                  </dt>
                  <dd>
                    <T
                      en="English (IELTS 7.5), Mandarin and Cantonese."
                      zh="英语（雅思 7.5）、普通话、粤语。"
                    />
                  </dd>
                </div>
                <div>
                  <dt>
                    <T en="Works in" zh="工具" />
                  </dt>
                  <dd>CapCut, Premiere Pro, Photoshop, Lightroom, Canva, ComfyUI, SPSS, SAS, R</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <NextLinks
        previous={{ to: 'home', label: <T en="Home" zh="首页" /> }}
        next={{ to: 'insta360', label: 'Insta360' }}
      />
    </>
  )
}
