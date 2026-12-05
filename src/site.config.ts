import type { CardListData, Config, IntegrationUserConfig, ThemeUserConfig } from './types'
export const theme: ThemeUserConfig = {
  title: '严嘉琪 | 金融科技与数据分析', author: '严嘉琪', author_en: 'Jiaqi Yan',
  description: '严嘉琪的个人项目主页：金融科技、数据分析、商业研究、公益实践与 FinGuide 投资工具。',
  description_en: 'Jiaqi Yan is a fintech student at Shenzhen University working across data analysis, business research and public-interest projects.',
  favicon: '/images/jiaqi-favicon.svg',
  locale: { lang: 'zh-CN', attrs: 'zh_CN', dateLocale: 'zh-CN', dateOptions: {year: 'numeric', month: 'short', day: 'numeric', timeZone: 'Asia/Shanghai'} },
  logo: { src: 'src/assets/jiaqi-portrait.png', alt: '严嘉琪的头像' },
  titleDelimiter: '', prerender: true, npmCDN: 'https://cdn.jsdelivr.net/npm', head: [], customCss: [],
  header: { menu: [
    {title:'项目',link:'/academic'}, {title:'关于',link:'/about'}
  ] },
  footer: {registration: {}, credits: true, social: {github:'https://github.com/Jessica17777'}},
  content: {externalLinksContent:' ↗', blogPageSize:15, externalLinkArrow:true, share:[]},
  personal: { location:'深圳，中国', githubUsername:'Jessica17777', email:'487475847@qq.com',
    blogStartDate:'2024-09-01T00:00:00+08:00', domains:{main:new URL(process.env.SITE_URL||'https://jessica17777.github.io').host} }
}
export const integ: IntegrationUserConfig = {
  links: {logbook:[],applyTip:[]},
  typography:{class:'break-words prose prose-axi dark:prose-invert dark:prose-axi prose-headings:font-medium'},
  mediumZoom:{enable:true,selector:'.prose .zoomable',options:{className:'zoomable'}}
}
export const terms: CardListData = {title:'站点说明',list:[]}
export const siteURL=process.env.SITE_URL || 'https://jessica17777.github.io'
export default {...theme,integ} as Config
