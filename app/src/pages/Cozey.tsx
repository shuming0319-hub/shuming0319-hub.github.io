import { HowItWorked } from '../components/HowItWorked'
import { Image } from '../components/Image'
import { NextLinks } from '../components/PageLinks'
import { Post } from '../components/Post'
import { Stats } from '../components/Stats'
import type { Photo } from '../components/Photos'
import { T } from '../language'

const rugs: Photo[] = [
  ['rug1.jpg', 'Caramel sundae dripping onto a golden rug'],
  ['rug2.jpg', 'Pomegranate on a deep red rug'],
  ['rug3.jpg', 'Chips and crumbs on an orange rug'],
  ['rug4.jpg', 'Spilled matcha on an olive rug'],
  ['rug5.jpg', 'Blush powder on a pink rug'],
  ['rug6.jpg', 'Blue-grey cake and a frosting knife on a grey rug'],
  ['rug7.jpg', 'Blueberries on a blue rug'],
]

function Intro() {
  return (
    <section>
      <div className="in row r named" data-s="r">
        <div className="head">
          <div className="ttl">
            <h2 className="co">Cozey</h2>
            <p className="links">
              <a href="https://www.cozey.com/">cozey.com</a>
              <a href="https://www.instagram.com/cozey/">Instagram @cozey</a>
            </p>
          </div>
          <p className="who">
            <T
              en="Content Creation Intern, September 2025 to April 2026"
              zh="Content Creation Intern，2025.09–2026.04"
            />
          </p>
          <div className="art truck">
            <Post
              href="https://www.instagram.com/p/DUWTzeXiTuR/"
              image="reveal.jpg"
              alt="A cream sectional sofa with pink and yellow cushions, with the words How is my Cozey couch holding up after 2 years?"
              title={<T en="New living room reveal, same sofa." zh="客厅焕新，沙发还是那张。" />}
              detail={<T en="@tonsablush, paid partnership" zh="@tonsablush，付费合作" />}
            />
          </div>
        </div>
        <div className="txt">
          <p className="star">
            <T en="Where it started" zh="故事的开始" />
          </p>
          <h3 className="case">
            <T
              en="When people picture a home, they’re picturing the life they want."
              zh={
                <>
                  人们对家的期待和想象，
                  <wbr />
                  其实是对理想生活的期待和想象。
                </>
              }
            />
          </h3>
          <p className="who sub">
            <i>
              <T en="The brand" zh="品牌与市场" />
            </i>
          </p>
          <p className="lead">
            <T
              en="Cozey makes modular furniture for everyday homes. Its main markets are Canada and the US, and it sells in Australia too."
              zh="Cozey 做模块化的功能性家居。以美加市场为主，也覆盖澳洲。"
            />
          </p>
          <p className="who sub">
            <i>
              <T en="The goal" zh="内容目的" />
            </i>
          </p>
          <p className="lead">
            <T
              en="Mostly branding: helping people get to know Cozey and feel at home with it."
              zh="主要是做品牌，让更多人认识 Cozey、喜欢 Cozey。"
            />
          </p>
          <p className="who sub">
            <i>
              <T en="Who we spoke to" zh="人群定位" />
            </i>
          </p>
          <p className="lead">
            <T
              en="City people aged 25 to 40 who want a home that looks good and works hard."
              zh="25–40 岁的都市消费者，既要好看也要好用。"
            />
          </p>

          <p className="star">
            <T en="My job" zh="我的工作" />
          </p>
          <h3 className="case">
            <T
              en="Show that life, sofa included."
              zh={
                <>
                  把理想生活拍出来，
                  <wbr />
                  沙发就在里面。
                </>
              }
            />
          </h3>
          <p>
            <T
              en="Creator collabs, my own videos and store openings, with about five posts a week for each platform. Instagram carried the brand’s look, and TikTok followed the trends."
              zh="达人合作、自己拍的内容、门店开业，每个平台每周约 5 条。Instagram 侧重品牌视觉，TikTok 侧重趋势。"
            />
          </p>
        </div>
      </div>
    </section>
  )
}

function People() {
  return (
    <section className="posts act">
      <div className="in row r" data-s="r">
        <div className="tx">
          <p className="star">
            <T en="The people" zh="找人" />
          </p>
          <h3>
            <T en="Start with a real home" zh="从真实的家开始" />
          </h3>
          <p>
            <T
              en="@tonsablush had the sofa at the top of this page for two years, so we asked how it was holding up. I did the outreach, hook, brief and draft review."
              zh="页面开头那张沙发，@tonsablush 用了两年，我们就问了问：现在怎么样？联系达人、想 hook、写 brief、审稿由我负责。"
            />
          </p>
          <p className="big">34.1K</p>
          <p>
            <T en="likes on that one video" zh="这一条视频的获赞" />
          </p>
          <HowItWorked
            facts={[
              {
                label: <T en="The creator" zh="达人" />,
                text: (
                  <T en="A returning customer with about 150K followers." zh="约 150K 粉丝的真实老客。" />
                ),
              },
              {
                label: <T en="The story" zh="怎么讲的" />,
                text: (
                  <T
                    en="Same sofa, new covers and a new rug, styled with other Cozey pieces."
                    zh="沙发还是原来那张，换了沙发套和地毯，再搭配其他产品。"
                  />
                ),
              },
              {
                label: <T en="How it spread" zh="如何放大" />,
                text: (
                  <T
                    en="Syndicated, with paid support from the performance team. 170 comments, about 23% engagement by followers."
                    zh="以 Syndicated 形式发布，Performance 团队付费放量。评论 170 条，互动率约 23%（按粉丝数计）。"
                  />
                ),
              },
            ]}
          />
          <HowItWorked
            title={<T en="How I pick creators" zh="我怎么选达人" />}
            facts={[
              {
                label: <T en="Start with real customers" zh="先看真实用户" />,
                text: (
                  <T
                    en="An honest unboxing from a customer with 4K followers became a partnership."
                    zh="一位 4K 粉丝用户的真实开箱，变成了一次合作。"
                  />
                ),
              },
              {
                label: <T en="Then check the data" zh="再用数据验证" />,
                text: (
                  <T
                    en="HypeAuditor for audience, performance and brand fit."
                    zh="用 HypeAuditor 看受众、表现和品牌契合度。"
                  />
                ),
              },
              {
                label: <T en="Leave room for the creator" zh="给达人留空间" />,
                text: (
                  <T
                    en="I write a clear brief and leave the wording to them."
                    zh="我把 brief 写清楚，怎么说交给达人。"
                  />
                ),
              },
            ]}
          />
        </div>
        <div>
          <h3>
            <T en="Holiday campaign" zh="节日 Campaign" />
          </h3>
          <p>
            <T en="Three creators, celebrating in their own spaces." zh="三位达人，在自己的空间里过节。" />
          </p>
          <div className="grid trio">
            <Post
              href="https://www.instagram.com/reel/DSXzZ6pkdcC/"
              image="garbo.jpg"
              alt="A smiling creator with curly dark hair sitting on a rug, with the title Garbo is Cozey for the Holidays"
              title="@garbo.zhu"
            />
            <Post
              href="https://www.instagram.com/reel/DR7KpAFjYhN/"
              image="maca.jpg"
              alt="A creator sitting at a wooden table in a hand-decorated room"
              title="@hey.maca"
            />
            <Post
              href="https://www.instagram.com/reel/DSNL2GyDXTS/"
              image="joanna.jpg"
              alt="A creator in a yellow sweater arranging food, with the title Joanna is Cozey for the Holidays"
              title="@byjoannache"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

function Ideas() {
  return (
    <section className="posts act">
      <div className="in row" data-s="l">
        <div className="tx">
          <p className="star">
            <T en="The ideas" zh="想点子" />
          </p>
          <h3>Lean on fantasy</h3>
          <p>
            <T
              en="I led the team’s AI testing, brought in ComfyUI and set the guidelines. Then a rug could match your spilled matcha, and a store could light up with lanterns."
              zh="我主导测试 AI 平台，引入 ComfyUI，建立内容生产规范。于是地毯能和打翻的抹茶配成一色，门店也能挂满灯笼。"
            />
          </p>
          <p>
            <T
              en="Imagination can run wild. The product has to stay real, with true details that match in every image."
              zh="想象可以天马行空，产品必须真实：细节准确，每张图都保持一致。"
            />
          </p>
          <figure className="wf">
            <Image
              name="workflow.jpg"
              alt="ComfyUI workflow: a first frame of the lantern-lit Cozey storefront and a last frame of a red envelope in a sunset sky, both connected to a Kling 3.0 video node with a written shot prompt"
            />
            <figcaption>
              <b>
                <T en="How the Lunar New Year video was made" zh="农历新年视频是怎么做的" />
              </b>
              <T
                en="First frame, last frame, and a prompt that reads like a shot list."
                zh="一张首帧，一张尾帧，一段像分镜的 prompt。"
              />
            </figcaption>
          </figure>
        </div>
        <div>
          <a className="post rugs" id="ai" href="https://www.instagram.com/p/DVoB6qNDUbv/">
            <span className="wall">
              {rugs.map(([name, alt]) => (
                <Image key={name} name={name} alt={alt} />
              ))}
            </span>
            <b>
              <T en="Dani Washable Rug launch" zh="Dani 可水洗地毯上新" />
            </b>
            <span className="n">
              <T en="Made with AI: ComfyUI" zh="AI 制作：ComfyUI" />
            </span>
            <span className="say">
              <T
                en="“Rugs that match your life, and the mess that comes with it.”"
                zh="“Rugs that match your life, and the mess that comes with it.”"
              />
            </span>
            <span className="say">
              <T
                en={
                  <>
                    <i>What I did:</i> concept, caption and AI images.
                  </>
                }
                zh="我做的：创意、文案、AI 做图。"
              />
            </span>
          </a>

          <div className="grid big2">
            <Post
              href="https://www.instagram.com/reel/DUrVcJQjSj7/"
              image="lunar.jpg"
              alt="A Cozey storefront at sunset with red lanterns and a red carpet"
              title={<T en="Lunar New Year" zh="农历新年" />}
              detail={<T en="Made with AI: ComfyUI + Kling" zh="AI 制作：ComfyUI + Kling" />}
            />
            <Post
              href="https://www.instagram.com/reel/DVWBjVXDdAL/"
              image="covers.jpg"
              alt="A green and white outdoor sofa on a sunny terrace by the sea"
              title={<T en="Waterproof sofa covers" zh="户外沙发防水罩" />}
              detail={<T en="Made with AI" zh="AI 制作" />}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

function Making() {
  return (
    <section className="posts act">
      <div className="in row r" data-s="r">
        <div className="tx">
          <p className="star">
            <T en="The making" zh="动手做" />
          </p>
          <h3>
            <T en="Shoot it, or remix it" zh="自己拍，也会再创作" />
          </h3>
          <p>
            <T
              en="Some videos I shot and edited from scratch. Others I remixed from material we already had, to catch a trend."
              zh="有些是我从头拍摄、剪辑的，有些是用现有素材再创作，追热点。"
            />
          </p>
          <p>
            <T
              en="Before jumping on a trend, I ask one thing: does it fit our brand?"
              zh="追热点之前，我会先问：这个热点适合我们品牌吗？"
            />
          </p>
        </div>
        <div>
          <div className="grid big2">
            <Post
              href="https://www.instagram.com/reel/DUbOFqskXfY/"
              image="gaia.jpg"
              alt="A hand clipping two sofa seats together with a plastic connector"
              title={<T en="Tools? Never heard of them." zh="工具？没听说过。" />}
              detail={<T en="Shot and edited by me" zh="自拍自剪" />}
            />
            <Post
              image="bedroom.jpg"
              alt="Two people in robes and towels reading on a bed in a wood-panelled room"
              title={<T en="Behind the bedroom shoot" zh="卧室新品拍摄花絮" />}
              detail={<T en="In-house shoot" zh="In-house 拍摄" />}
            />
          </div>
          <p className="say">
            <T
              en="I helped make the bedroom launch ads. First weekend: 126% of the sales target."
              zh="我协助产出卧室新品的投放素材，首周末达成销售目标的 126%。"
            />
          </p>
        </div>
      </div>
    </section>
  )
}

function Stores() {
  return (
    <section className="posts act">
      <div className="in row" data-s="l">
        <div className="tx">
          <p className="star">
            <T en="The stores" zh="跑门店" />
          </p>
          <h3>
            <T en="Howdy, Calgary" zh="你好，卡尔加里" />
          </h3>
          <p>
            <T
              en="We told the opening as Calgary’s local news."
              zh="我们把开业当成卡尔加里的本地新闻来讲。"
            />
          </p>
          <p className="big">532K+</p>
          <p>
            <T
              en="plays on Instagram and Facebook, 40.8% of reach from non-followers"
              zh="IG 与 FB 总播放，40.8% 的触达来自非粉丝"
            />
          </p>
          <HowItWorked
            facts={[
              {
                label: <T en="The scope" zh="范围" />,
                text: (
                  <T
                    en="Store openings in Vancouver, Calgary and Montreal, from construction to opening day."
                    zh="温哥华、卡尔加里、蒙特利尔门店开业，从建设到开业当天。"
                  />
                ),
              },
              {
                label: <T en="What I did" zh="我做了什么" />,
                text: (
                  <T
                    en="Wrote the briefs and coordinated internal and external teams."
                    zh="撰写 brief，协调内外部团队。"
                  />
                ),
              },
              {
                label: <T en="What stayed" zh="沉淀" />,
                text: (
                  <T
                    en="Everything went live on time, and the process became a team template."
                    zh="全部按时上线，流程沉淀为团队模版。"
                  />
                ),
              },
              {
                label: <T en="Also" zh="另外" />,
                text: (
                  <a href="https://www.tiktok.com/@cozey/video/7608984097406340372">
                    <T en="A store video with a photographer" zh="和摄影师合作的门店视频" />
                  </a>
                ),
              },
            ]}
          />
        </div>
        <div>
          <div className="grid big2">
            <Post
              href="https://www.instagram.com/p/DV3gsI3DdLX/"
              image="homeshow.jpg"
              alt="A bright Cozey booth at a home show, with sofas and a round blue sign"
              title="National Home Show"
              detail={<T en="Products and visitors, 3 videos" zh="产品与顾客互动，3 条视频" />}
            />
            <Post
              href="https://www.tiktok.com/@cozey/video/7608238364759690516"
              image="calgary.jpg"
              alt="A sofa, chair and round table inside the new Calgary store"
              title={<T en="Calgary, now open" zh="卡尔加里开业" />}
              detail={<T en="426.3K plays on TikTok" zh="TikTok 播放 426.3K" />}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

function Results() {
  return (
    <section className="posts">
      <div className="in" data-s="m">
        <div className="duo">
          <div>
            <p className="star">
              <T en="How it went" zh="后来呢" />
            </p>
            <h3>
              <T en="Cozey grew on people." zh="喜欢 Cozey 的人更多了。" />
            </h3>
            <p className="big">+30.7%</p>
            <p className="sum">
              <T en="Instagram engagement during my internship" zh="实习期间 Instagram 互动率的提升" />
            </p>
          </div>
          <div className="stats res">
            <Stats
              rows={[
                { label: <T en="Instagram followers" zh="Instagram 粉丝" />, value: '+19.7%' },
                { label: <T en="TikTok followers" zh="TikTok 粉丝" />, value: '+10.5%' },
              ]}
            />
            <p className="who sub">
              <i>
                <T en="What I learned" zh="我学到的" />
              </i>
            </p>
            <p className="lead">
              <T
                en="Stay consistent, be authentic, and make content that’s both beautiful and useful."
                zh="保持一致，保持真诚，把内容做得又美又实用。"
              />
            </p>
          </div>
        </div>
        <p className="note">
          <T
            en="Growth is for Cozey’s own accounts, September 2025 to April 2026. Some posts had paid promotion."
            zh="增长数据来自 Cozey 官方账号，2025 年 9 月至 2026 年 4 月，部分内容有付费推广。"
          />
        </p>
      </div>
    </section>
  )
}

export function Cozey() {
  return (
    <>
      <Image className="far hd co-c" name="cozey-bed.jpg" alt="" />
      <Intro />
      <People />
      <Ideas />
      <Making />
      <Stores />
      <Results />
      <NextLinks />
    </>
  )
}
