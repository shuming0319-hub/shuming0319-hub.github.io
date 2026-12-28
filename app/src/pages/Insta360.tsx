import { Image } from '../components/Image'
import { BackLinks, NextLinks } from '../components/PageLinks'
import { Post } from '../components/Post'
import { Stats } from '../components/Stats'
import { T } from '../language'

const creatorPosts = [
  {
    href: 'https://www.instagram.com/reel/DeWLih8FHKH/',
    image: 'planet.jpg',
    alt: 'A hand placing a tiny astronaut on a miniature moon',
    title: '@bercine.lu',
    detail: <T en="2.6M views" zh="播放 2.6M" />,
  },
  {
    href: 'https://www.instagram.com/reel/DeggGIOkhmy/',
    image: 'flower.jpg',
    alt: 'A pink petal with a water droplet about to fall',
    title: '@bercine.lu',
    detail: <T en="3M views" zh="播放 3M" />,
  },
  {
    href: 'https://www.instagram.com/reel/Dd_AcUeDFyr/',
    image: 'tunnel.jpg',
    alt: 'A figure standing in the light of a dark concrete ramp',
    title: '@eyesofbelga',
    detail: <T en="6.2M views" zh="播放 6.2M" />,
  },
  {
    href: 'https://www.instagram.com/reel/DeMGISkN5vq/',
    image: 'mushroom.jpg',
    alt: 'A red mushroom with white flecks standing in dry pine needles',
    title: '@filmwshiv',
    detail: <T en="302K views" zh="播放 302K" />,
  },
  {
    href: 'https://www.instagram.com/reel/Db4tCzIQLLA/',
    image: 'cafe.jpg',
    alt: 'A man walking out of a blue cafe door with the word stop in yellow behind',
    title: '@ruka.mate',
    detail: <T en="973K views" zh="播放 973K" />,
  },
  {
    href: 'https://www.instagram.com/p/Dc2Q5SLm7sL/',
    image: 'market.jpg',
    alt: 'A person seen from behind in front of patterned rugs, with the title Ace Pro 2',
    title: '@esxfilms',
    detail: <T en="Labor Day sale post" zh="Labor Day 大促素材" />,
  },
] as const

const visionLink = <a href="https://www.instagram.com/insta360_vision/">@insta360_vision</a>
const laborDay = 'https://www.instagram.com/p/Dc2Q5SLm7sL/'

export function Insta360() {
  return (
    <>
      <Image className="far hd co-i" name="insta-bg.jpg" alt="" />
      <BackLinks previous={{ to: 'about', label: <T en="About me" zh="关于我" /> }} />

      <section>
        <div className="in row r" data-s="r">
          <div className="txt">
            <div className="ttl">
              <h2 className="co">Insta360</h2>
              <p className="links">
                <a href="https://www.insta360.com/">insta360.com</a>
                <a href="https://www.instagram.com/insta360/">Instagram @insta360</a>
              </p>
            </div>
            <p className="who">
              <T en="Social Media Intern, June to September 2026" zh="Social Media Intern，2026.06–2026.09" />
            </p>

            <p className="star">
              <T en="Where it started" zh="故事的开始" />
            </p>
            <h3 className="case">
              <T
                en="Everyone wants to create. Nobody wants to read the manual."
                zh={
                  <>
                    人人都想创作，
                    <wbr />
                    没人想看说明书。
                  </>
                }
              />
            </h3>
            <p className="who sub">
              <i>
                <T en="The market" zh="市场与公司" />
              </i>
            </p>
            <p className="lead">
              <T
                en="People share their everyday lives online, and buy what makes them feel something. Insta360 wants anyone to be able to create. Its main overseas market is North America, home to over 50% of its social followers."
                zh="大家习惯在社媒上记录和分享生活，也愿意为情绪买单。Insta360 想降低使用门槛，让每个人都能成为创造者。海外主攻北美，社媒粉丝占比 50% 以上。"
              />
            </p>
            <p className="who sub">
              <i>
                <T en="The team’s goal" zh="团队目标" />
              </i>
            </p>
            <p className="lead">
              <T
                en="Grow reach on the official overseas accounts. Different products for different people, each shown in the scene where it shines."
                zh="提升官方海外社媒曝光。用分层的产品矩阵覆盖不同人群，再用场景化内容展示每款产品的优势。"
              />
            </p>
            <p className="loop">
              <T en="See → want → buy → create → repeat" zh="内容 → 种草 → 转化 → 再创作 → 新的内容" />
            </p>
            <p className="who sub">
              <i>
                <T en="Who we spoke to" zh="人群定位" />
              </i>
            </p>
            <p className="lead">
              <T
                en="People who enjoy good content and love to share it. Some already own a camera, others are just getting curious."
                zh="乐于看到好内容、也乐于分享的人。有的已经是用户，有的刚开始感兴趣。"
              />
            </p>

            <p className="star">
              <T en="My job" zh="我的工作" />
            </p>
            <h3 className="case">
              <T
                en="Make content that works now, and keeps working later."
                zh={
                  <>
                    做现在有人看，
                    <wbr />
                    以后还能用的内容。
                  </>
                }
              />
            </h3>
            <p>
              <T
                en="Find creators and ideas with hit potential, for both the official account and @insta360_vision, the brand’s photography account, which I helped run. The aim: more reach, more people who want one, and a library of content that lasts."
                zh="找到有爆款潜力的达人和点子，为官号和矩阵号 @insta360_vision 供稿，并参与矩阵号运营。既要提高曝光、带动种草，也要沉淀能长期使用的内容资产。"
              />
            </p>
          </div>
          <div className="art truck">
            <Post
              href="https://www.instagram.com/reel/DfHv4SSiOau/"
              image="pumpkin.jpg"
              alt="A glowing carved pumpkin in a miniature haunted set with a red sky"
              title={<T en="A toy truck in a tiny haunted world." zh="玩具卡车开进迷你万圣节。" />}
              detail={<T en="With @bercine.lu, 146K views" zh="和 @bercine.lu 合作，播放 146K" />}
            />
          </div>
        </div>
      </section>

      <section className="posts act">
        <div className="in row r" data-s="r">
          <div className="tx">
            <p className="star">
              <T en="The people" zh="找人" />
            </p>
            <h3>
              <T en="Find creators with a hit in them" zh="找到有爆款潜力的达人" />
            </h3>
            <p>
              <T
                en="I looked for strong content and hit potential. 25 new photographers with 10K to 100K followers, all on product exchange. One trade with @bercine.lu came back as six posts. I did outreach, briefs, reviews and recaps, and helped plan creators for launches."
                zh="看内容能力，也看爆款潜力。25 位 10K–100K 粉丝的新达人，全部产品置换，其中和 @bercine.lu 的一次置换换回了六条内容。建联、brief、审核、复盘由我负责，也参与新品达人策划。"
              />
            </p>
            <p>
              <T
                en="When a post took off, I turned what worked into a reusable template, then tested it on new content."
                zh="内容爆了，就把有效的做法沉淀成可复用的爆款模板，再用新内容验证。"
              />
            </p>
          </div>
          <div>
            <div className="grid">
              {creatorPosts.map((post) => (
                <Post key={post.href} {...post} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="posts act">
        <div className="in row" data-s="l">
          <div className="tx">
            <p className="star">
              <T en="The ideas" zh="想点子" />
            </p>
            <h3>
              <T
                en="Got a good idea? Get it made."
                zh={
                  <>
                    有好点子，<span style={{ display: 'inline-block' }}>就把它拍出来</span>
                  </>
                }
              />
            </h3>
            <p>
              <T
                en="I’d find the right creator to bring it to life. These two we made in-house: my concepts, and I helped shoot and edit."
                zh="我会为点子找到合适的达人来制作。这两条是内部拍的：点子是我想的，也参与了拍摄和剪辑。"
              />
            </p>
            <blockquote>
              <T en="“Finally art / photography without AI.”" zh="“Finally art / photography without AI.”" />
              <span className="n">
                <T en="Comment on the Van Gogh reel, 1,614 likes" zh="梵高那条的评论，获赞 1,614" />
              </span>
            </blockquote>
          </div>
          <div>
            <div className="grid big2 lg">
              <Post
                href="https://www.instagram.com/reel/DemRimFjf6B/"
                image="stars.jpg"
                alt="Colourful star shapes streaking through the dark"
                title={<T en="Shooting stars, made at home" zh="在家造一场流星雨" />}
                detail={<T en="18.8M views" zh="播放 18.8M" />}
              />
              <Post
                href="https://www.instagram.com/reel/DdJJahAh1QN/"
                image="vangogh.jpg"
                alt="A sunflower seen through rippled glass, like an oil painting"
                title={<T en="Van Gogh, with hand soap" zh="用洗手液拍出梵高" />}
                detail={<T en="12.3M views" zh="播放 12.3M" />}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="posts act">
        <div className="in row r" data-s="r">
          <div className="tx">
            <p className="star">
              <T en="The account" zh="做账号" />
            </p>
            <h3>
              <T
                en="An account for people with an eye for beauty"
                zh={
                  <>
                    给对美有感觉的人<span style={{ display: 'inline-block' }}>做的账号</span>
                  </>
                }
              />
            </h3>
            <p>
              <T
                en={
                  <>
                    {visionLink} is all about photography. Its goals: reach and new followers. I helped run it
                    and led its World Photography Day giveaway.
                  </>
                }
                zh={
                  <>
                    矩阵号 {visionLink} 定位影像摄影，主要目标是曝光和涨粉。我参与运营，并主要负责世界摄影日
                    Giveaway。
                  </>
                }
              />
            </p>
            <p className="big">40K</p>
            <p>
              <T en="followers by the end of Q3, up from 20K" zh="Q3 末粉丝数，由 20K 增长而来" />
            </p>
          </div>
          <div>
            <div className="shots">
              <figure>
                <a className="post" href="https://www.instagram.com/p/DcOCBY1m_22/">
                  <Image
                    name="giveaway.jpg"
                    alt="World Photography Day Giveaway poster, a hand holding an Insta360 camera at night"
                  />
                  <figcaption>
                    <T en="Giveaway, led by me" zh="Giveaway，主要由我负责" />
                    <span className="n">
                      <T en="4.7K likes, 4.6K comments" zh="获赞 4.7K，评论 4.6K" />
                    </span>
                  </figcaption>
                </a>
              </figure>
              <figure>
                <a className="post" href="https://www.instagram.com/p/Daptz_HFJ_v/">
                  <Image
                    name="awards.jpg"
                    alt="Insta360 Global Awards 2026 poster with a portrait of juror Peter McKinnon"
                  />
                  <figcaption>
                    <T en="Leica awards, supported" zh="Leica 影像大赛，参与配合" />
                    <span className="n">
                      <T en="2.8K likes" zh="获赞 2.8K" />
                    </span>
                  </figcaption>
                </a>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <section className="posts">
        <div className="in" data-s="m">
          <div className="duo">
            <div>
              <p className="star">
                <T en="How it went" zh="后来呢" />
              </p>
              <h3>
                <T en="People stopped scrolling." zh="大家真的停下来看了。" />
              </h3>
              <p className="big">40M+</p>
              <p className="sum">
                <T
                  en="public views on the creator posts and in-house ideas above, as of December&nbsp;2026"
                  zh="以上达人作品和 in-house 创意的公开播放量，截至 2026 年 12 月"
                />
              </p>
            </div>
            <div className="stats res">
              <Stats
                rows={[
                  {
                    label: <T en="Creators who became long-term partners" zh="成为长期合作伙伴的达人" />,
                    value: '5',
                  },
                  {
                    label: (
                      <T
                        en={
                          <>
                            Likes on <a href={laborDay}>the creator post</a> that fronted the Labor Day sale
                          </>
                        }
                        zh={
                          <>
                            Labor Day 大促主推的<a href={laborDay}>达人素材</a>获赞
                          </>
                        }
                      />
                    ),
                    value: '5.8K',
                  },
                ]}
              />
              <p className="who sub">
                <i>
                  <T en="What I learned" zh="我学到的" />
                </i>
              </p>
              <p className="lead">
                <T
                  en="Content puts the product to work. Show what it captures, and think bold."
                  zh="内容就是产品的生产力。展示相机拍到的世界，大胆去想。"
                />
              </p>
            </div>
          </div>
          <p className="note">
            <T
              en="Public Instagram counts, which may include paid promotion. Colleagues ran @insta360, and some posts went live after my internship."
              zh="播放量为 Instagram 公开数据，可能包含付费推广。@insta360 由其他同事运营，部分作品在我离职后上线。"
            />
          </p>
        </div>
      </section>

      <NextLinks
        previous={{ to: 'about', label: <T en="About me" zh="关于我" /> }}
        next={{ to: 'cozey', label: 'Cozey' }}
      />
    </>
  )
}
