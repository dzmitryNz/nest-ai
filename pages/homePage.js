import { Selector as $ } from 'testcafe'
import basePage from './basePage'
import search from './searchModule'

const homePage = {
  url: '',
  search,
  posts: $('a[href^="https://github.com/"]'),
  siteTitle: $('h1, h2, h3').withText(/Github User/i),
  searchInput: $('input[type="text"], input[type="search"], input[placeholder*="Search"], input[placeholder*="search"]')
}
export default { ...basePage, ...homePage }
