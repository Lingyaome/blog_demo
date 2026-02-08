// DO NOT EDIT THESE LINES!!!!! ---------------------------------------------------
import { data as momentList } from "#theme/data/moments.data";
import { data as friendList } from "#theme/data/friends.data";
import { data as iconList } from "#theme/configs/iconList";

// experimental: i18n
import { languageFile as zh } from "#theme/lang/zh_CN";
import { languageFile as en } from "#theme/lang/en_US";

const languageMap: Record<string, any> = { zh, en };

// LANGUAGES ----------------------------------------------------------------------
// hey !!! you !!!
// change it to "zh" if you want to use Chinese
// website language (zh / en)
const defaultLanguage = "zh";
const languageFile = languageMap[defaultLanguage] || en; // do not edit it

// CONFIGS ----------------------------------------------------------------------
export const globalConfig = {
  title: "夜墨·个人博客", // title
  description: "参考 Vue 指南布局的极简深色个人博客。", // description
  author: "夜墨", // your name
  favicon:
    "https://avatars.githubusercontent.com/u/583231?v=4", // favicon (suggest: circle mask)
  url: "https://example.com", // main url (https://xxxx.xxx)
  blogBase: {
    type: "github", // github / gitea
    giteaUrl: "https://gitea.com", // if the type is gitea, fill in the gitea url like: https://gitea.com
    repo: "silvaire-qwq/Miracle", // the repo of ur blog
  },
  dateCreated: "2024-09-18", // date created (YYYY-MM-DD)

  // theme setting
  styles: {
    color: {
      hue: 220,
      intensity: {
        light: 12, // suggestion: 20
        dark: 10, // suggestion: 15 ~ 20
      },
      lightness: {
        light: 52, // suggestion: 50
        dark: 30, // suggestion: 55 (it looks like catppuccin + mauve when hue is 300)
      },
    },
    visual: {
      transition: 12, // x[s(second(s))] / 100 | e.g. 10 -> 0.1s (default)
      gap: 14, // x[px]
      radius: 20, // x[px]
      transparent: false, // transparent? (for year & artist)
      uppercase: false, // CATEGORIES / Categories
      mono: false, // use monospace font for title
      cardHover: {
        scale: 1.03,
        maxMove: 8,
        easing: 0.3,
      }
    },
  },

  // homepage setting (when globalConfig.modules.banner is a url)
  homePage: {
    avatar:
      "https://avatars.githubusercontent.com/u/583231?v=4", // your avatar
    city: "杭州 · China", // your location
    introduce:
      "以 Vue 指南的清晰结构为灵感，记录设计、代码与生活的微光。", // introduce your self

    // modules
    modules: {
      banner: "avatar", // img url or "avatar"
      about: true, // about
      lastMoment: false, // last moment
      recentPosts: true, // recent posts
      projects: false, // projects (very sloooooow)
      musics: false, // music list
      techStack: true, // tech stack
      friends: false, // friends
    },

    // stacks (https://cdn.jsdelivr.us/gh/devicons/devicon/icons/${stack.icon}/${stack.icon}-original.svg)
    stacks: [
      { name: "Vue", icon: "vuejs" },
      { name: "Vite", icon: "vitejs" },
      { name: "TypeScript", icon: "typescript" },
      { name: "Figma", icon: "figma" },
      { name: "CSS", icon: "css3" },
      { name: "Node.js", icon: "nodejs" },
    ],
  },

  github: "example", // your github username

  // navigation items
  nav: [
    { text: languageFile.dashboard, link: "/" },
    {
      text: languageFile.articles,
      items: [
        { text: languageFile.archives, link: "/archives" },
        { text: languageFile.moments, link: "/moments" },
      ],
    },
    {
      text: languageFile.others,
      items: [
        { text: languageFile.friends, link: "/friends" },
        // enable / disable music list
        { text: languageFile.musics, link: "/musics" },
        { text: languageFile.manager, link: "/manager" },
        // enable / disable comments
        { text: languageFile.whiteboard, link: "/whiteboard" },
      ],
    },
  ],

  // comments
  comments: {
    enable: true,
    type: "twikoo",
    giscus: {
      repo: "silvaire-qwq/Miracle",
      repoId: "R_kgDOPz1WLw",
      categoryId: "DIC_kwDOPz1WL84Cvsrq",
      themes: {
        light: "https://giscus.catppuccin.com/themes/latte.css",
        dark: "https://giscus.catppuccin.com/themes/mocha.css",
      },
    },
    twikoo: {
      env: "https://twikoo.qwq.blue",
    },
  },

  // waterfall
  waterfall: {
    oneColumnMax: 700,
    twoColumnMax: 1050,
  },

  // friend weight (default: 0)
  // the higher the weight, the lower the friend will be displayed
  friendWeights: {
    // example: -99, // "example" will be displayed at the top
    qwq: -99,
    friends: -1,
    unable: 0, // "unable" will be displayed at the bottom
  },

  // netease music list
  musicList: "7761179667",

  // DO NOT EDIT THESE VALUES!!!!!
  friends: friendList,
  moments: momentList,
  lang: languageFile,
  icon: iconList,
};
