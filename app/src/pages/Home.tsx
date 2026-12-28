import type { ReactNode } from 'react'
import { BusStop, Leap, Trade } from '../components/Figures'
import { Handwriting } from '../components/Handwriting'
import { Image } from '../components/Image'
import { Photos } from '../components/Photos'
import type { ImageName } from '../data/images'
import { T } from '../language'
import { PageLink } from '../navigation'
import { useBoatPassed } from '../river/River'

const Arrow = () => (
  <>
    &nbsp;<i className="go">→</i>
  </>
)

/** A picture on the homepage. It sits inside a stop, so the whole stop is the link. */
function Tile({
  image,
  alt,
  title,
  detail,
}: {
  image: ImageName
  alt: string
  title: ReactNode
  detail: ReactNode
}) {
  return (
    <span>
      <Image name={image} alt={alt} />
      {title}
      <span className="n">{detail}</span>
    </span>
  )
}

/** The far bank: an ink figure, and a note that appears when the boat rows by. */
function Bank({ figure, note }: { figure: ReactNode; note: ReactNode }) {
  const { ref, passed } = useBoatPassed()
  return (
    <div className="bank">
      {figure}
      <div className={passed ? 'note2' : 'note2 wait'} ref={ref}>
        <p>{note}</p>
      </div>
    </div>
  )
}

export function Home() {
  return (
    <>
      <div className="hero">
        <div className="in">
          <p className="hand hey">
            <Handwriting en="Hey! This is Ming." zh="嘿！我是舒茗。" />
          </p>
          <h1>
            <T
              en={
                <>
                  I make people stop scrolling.
                  <br />
                  (But please keep scrolling&nbsp;<span className="pt">👇</span>)
                </>
              }
              zh={
                <>
                  我的工作是让人停下来别划了。
                  <br />
                  <span style={{ marginLeft: '-.5em' }}>（</span>但请你
                  <span style={{ whiteSpace: 'nowrap' }}>
                    继续往下划&nbsp;<span className="pt">👇</span>）
                  </span>
                </>
              }
            />
          </h1>
        </div>
        {/* Empty on purpose: the river's first bends are drawn here. */}
        <div className="pic" />
      </div>

      <section className="stops">
        <div className="in">
          <div className="leg l first" data-s="l">
            <PageLink className="stop" to="about">
              <b>
                <T en="About me" zh="关于我" />
              </b>
              <strong>
                <T
                  en="My first content strategy was a random bus."
                  zh={
                    <>
                      我的第一个内容策略，
                      <wbr />
                      是随便上一辆公交。
                    </>
                  }
                />
              </strong>
              <em>
                <T
                  en="What I learned riding around with a camera and no plan."
                  zh={
                    <>
                      带着相机、没有计划地坐车，
                      <wbr />
                      我学到了什么。
                    </>
                  }
                />
                <Arrow />
              </em>
            </PageLink>
            <PageLink className="bank face" to="about" tabIndex={-1} aria-hidden="true">
              <Photos photos={[['me.jpg', '']]} />
            </PageLink>
          </div>

          <div className="leg r" id="exp" data-s="r">
            <div className="wrap">
              <PageLink className="stop" to="insta360">
                <b>Insta360</b>
                <small>
                  <T en="Social Media Intern, Jun to Sep 2026" zh="Social Media Intern，2026.06–2026.09" />
                </small>
                <strong className="ka">
                  <T
                    en="Scene-led stories. Zero-cash&nbsp;collabs."
                    zh={
                      <>
                        场景化驱动内容叙事 &amp;
                        <wbr />
                        &nbsp;零现金成本合作
                      </>
                    }
                  />
                </strong>
                <em>
                  <T
                    en={
                      <>
                        Product-exchange collabs. Low cost, and a win for both sides. 40M+&nbsp;views,{' '}
                        <span style={{ whiteSpace: 'nowrap' }}>in-house</span> ideas included.
                      </>
                    }
                    zh={
                      <>
                        产品置换合作，低成本，也共赢。
                        <wbr />
                        加上 in-house 创意，共 40M+ 播放。
                      </>
                    }
                  />
                  <Arrow />
                </em>
                <span className="work">
                  <Tile
                    image="pumpkin.jpg"
                    alt="A glowing pumpkin in a miniature haunted set"
                    title="@bercine.lu"
                    detail={<T en="146K views" zh="播放 146K" />}
                  />
                  <Tile
                    image="tunnel.jpg"
                    alt="A figure standing in the light of a dark concrete ramp"
                    title="@eyesofbelga"
                    detail={<T en="6.2M views" zh="播放 6.2M" />}
                  />
                  <Tile
                    image="market.jpg"
                    alt="A person seen from behind in front of patterned rugs, with the title Ace Pro 2"
                    title="@esxfilms"
                    detail={<T en="Labor Day sale post" zh="Labor Day 大促素材" />}
                  />
                </span>
              </PageLink>
            </div>
            <Bank figure={<Trade />} note={<T en="This river never freezes." zh="这条河不会结冰。" />} />
          </div>

          <div className="leg l" data-s="l">
            <div className="wrap">
              <PageLink className="stop" to="cozey">
                <b>Cozey</b>
                <small>
                  <T
                    en="Content Creation Intern, Sep 2025 to Apr 2026"
                    zh="Content Creation Intern，2025.09–2026.04"
                  />
                </small>
                <strong>
                  <T
                    en="I asked one question about a sofa. 34.1K people liked the answer."
                    zh={
                      <>
                        我问了一个沙发的问题，
                        <wbr />
                        34.1K 人点了赞。
                      </>
                    }
                  />
                </strong>
                <em>
                  <T
                    en="I shoot, I edit, and I team up with creators."
                    zh="自己拍，自己剪，也和创作者一起做内容。"
                  />
                </em>
                <em className="ai" data-section="ai">
                  <T en="With AI, our content gets to dream bigger." zh="AI 让我们的内容更有想象力。" />
                  <Arrow />
                </em>
                <span className="work">
                  <Tile
                    image="reveal.jpg"
                    alt="A cream sofa with pink and yellow cushions, two years after it was bought"
                    title="@tonsablush"
                    detail={<T en="34.1K likes" zh="获赞 34.1K" />}
                  />
                  <Tile
                    image="lunar.jpg"
                    alt="A Cozey storefront with red lanterns"
                    title={<T en="Lunar New Year" zh="农历新年" />}
                    detail={<T en="Made with AI" zh="AI 制作" />}
                  />
                  <Tile
                    image="calgary.jpg"
                    alt="Inside the new Calgary store"
                    title={<T en="Calgary opening" zh="卡尔加里开业" />}
                    detail={<T en="426.3K plays" zh="播放 426.3K" />}
                  />
                </span>
              </PageLink>
            </div>
            <Bank
              figure={<Leap />}
              note={<T en="Rocks happen. Rivers go around." zh="遇到石头，绕过去就是了。" />}
            />
          </div>

          <div className="leg r" data-s="r">
            <div className="wrap">
              <PageLink className="stop" to="hobbies">
                <b>
                  <T en="Hobbies" zh="爱好" />
                </b>
                <small>
                  <T en="Off the clock" zh="下班以后" />
                </small>
                <strong>
                  <T
                    en="My favorite photos happened along the way."
                    zh={
                      <>
                        我最喜欢的照片，
                        <wbr />
                        都是在路上碰到的。
                      </>
                    }
                  />
                </strong>
                <em>
                  <T
                    en="A camera, a snowboard, and one song on repeat."
                    zh="一台相机，一块滑雪板，一首单曲循环的歌。"
                  />
                  <Arrow />
                </em>
                <span className="work trip">
                  <Photos
                    photos={[
                      ['train.jpg', 'A red freight train curving through a snowy forest'],
                      ['squirrel.jpg', 'A squirrel looking out from the side of a tree'],
                      ['spire.jpg', 'A church spire catching the evening light'],
                    ]}
                  />
                </span>
              </PageLink>
            </div>
            <Bank
              figure={<BusStop />}
              note={
                <T en="You made it this far. We must both be curious." zh="能走到这里，看来我们都很好奇。" />
              }
            />
          </div>
        </div>
      </section>

      <div className="in next lft end">
        <p className="new">
          <T en="Next stop: something new." zh="下一站：新的开始。" />
          <small>
            <T en="Excited for it already." zh="已经开始期待了。" />
          </small>
        </p>
      </div>
    </>
  )
}
