# Ming Shu portfolio

Live at https://mingshu.me. Built with React, TypeScript and Vite.

## Where things are

| Folder | What it holds |
| --- | --- |
| `app/src/pages/` | The five pages: Home, About, Insta360, Cozey, Hobbies. Most of the words are here. |
| `app/src/components/` | Shared pieces, such as the menu, the footer and the tile for a post. |
| `app/src/river/` | The river and the rowing boat. |
| `app/src/styles/` | Colours, type and layout. |
| `img/` | Photos. |
| `index.html`, `assets/` | The finished site, made by the build. Don't edit these by hand. |
| `CNAME` | The site's own domain. Keep it. |

## Changing something

Every line of copy holds both languages: `<T en="Say hi" zh="打个招呼" />`.

```sh
cd app
npm install
npm run dev      # see changes while working
npm run build    # write the finished site to the top folder
```

Commit the build together with the change. GitHub Pages serves the top folder of `main`, so a merge to `main` goes live
in about a minute.

- **New photo:** put it in `img/` and add its size to `app/src/data/images.ts`.
- **New Chinese characters:** the build adds them to the font by itself (it downloads the original font once).
- **Tab icon and shared-link picture:** the beanie is `app/brand/beanie.svg`. After changing it or the headline, build,
  then run `node scripts/brand.mjs` in `app/`.
- **New Chinese handwriting:** see `app/scripts/handwriting.py`.
