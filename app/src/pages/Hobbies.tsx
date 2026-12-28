import { Listening } from '../components/Figures'
import { Image } from '../components/Image'
import { BackLinks, NextLinks } from '../components/PageLinks'
import { Photos } from '../components/Photos'
import { T } from '../language'

export function Hobbies() {
  return (
    <>
      <Image className="far" name="dusk-wide.jpg" alt="" />
      <BackLinks previous={{ to: 'cozey', label: 'Cozey' }} />

      <section>
        <div className="in" data-s="m">
          <h2 className="mid co">
            <T en="Off the clock" zh="下班以后" />
          </h2>
          <div className="duo roll">
            <div>
              <h3>
                <T en="Photography" zh="摄影" />
              </h3>
              <p className="cap">
                <T
                  en="Still riding with no plan, still bringing the camera."
                  zh="还是没有计划，还是带着相机。"
                />
              </p>
              <Photos
                photos={[
                  ['train.jpg', 'A red freight train curving through a snowy forest below white mountains'],
                ]}
              />
            </div>
            <div className="sheet">
              <Photos photos={[['horses.jpg', 'A line of horses walking along a blue lake']]} />
              <Photos
                photos={[['lake.jpg', 'A small figure in red on the grass by a lake, with mountains behind']]}
              />
            </div>
          </div>
          <p className="swipe">
            <T en="Swipe for more photos →" zh="左右滑动看更多照片 →" />
          </p>
          <div className="reel" tabIndex={0} role="region" aria-label="More photos / 更多照片">
            <Photos
              photos={[
                ['squirrel.jpg', 'A squirrel looking out from the side of a tree in golden light'],
                ['stupa.jpg', 'A white stupa in front of a red temple and brown hills'],
                ['dome.jpg', 'A domed stone church in falling snow'],
                ['spire.jpg', 'A church spire catching the evening light'],
                ['magnolia2.jpg', 'A white magnolia tree beside a greenhouse'],
              ]}
            />
          </div>
        </div>
      </section>

      <section className="posts">
        <div className="in" data-s="m">
          <div className="duo roll">
            <div>
              <h3>
                <T en="Snowboarding" zh="滑雪" />
              </h3>
              <p className="cap">
                <T
                  en="The one time I’m happy to see things go downhill."
                  zh="唯一一件我乐意看它“走下坡路”的事。"
                />
              </p>
              <Photos
                photos={[
                  ['lift.jpg', 'View from a chairlift at night, a white snowboard hanging above a lit slope'],
                ]}
              />
            </div>
            <div>
              {/* Not Ming's words, so it stays in quote marks and out of the handwriting. */}
              <blockquote className="kept2">
                <T en="“Accept the unresolved. Enjoy the speed.”" zh="“接受悬而未决 享受速度”" />
              </blockquote>
              <Photos
                small
                photos={[
                  ['board.jpg', 'Ming sitting on the snow in a helmet, one foot strapped to a snowboard'],
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="in row r" data-s="r">
          <div className="txt">
            <h2>
              <T en="Sit for a song" zh="坐下来，听首歌" />
            </h2>
            <p>
              <T en="On repeat in 2026: " zh="2026 年一直在循环：" />
              <a
                href="https://shazam.com/song/1440935017/great-big-bundle-of-love"
                target="_blank"
                rel="noopener"
              >
                Great Big Bundle of Love
              </a>
              <T en=", Brenton Wood" zh="，Brenton Wood" />
            </p>
          </div>
          <div className="art">
            <Listening />
          </div>
        </div>
      </section>

      <NextLinks previous={{ to: 'cozey', label: 'Cozey' }} />
    </>
  )
}
