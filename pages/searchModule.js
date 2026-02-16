import { Selector as $, t } from 'testcafe'
import basePage from './basePage'

/**
 * search can exist on multiple pages so we make it a module
 * that we can then require on multiple pages
 */
const searchModule = {
  box: $('input[type="text"], input[type="search"], input[placeholder*="Search"], input[placeholder*="search"]'),
  results: $('a[href^="https://github.com/"]'),
  noResultsMsg: $('*').withText(/not found|no results|no user/i),

  /**
   * Search GitHub users
   * @param  {string} text
   */
  async forText (text) {
    await t
      .typeText(this.box, text)
      .pressKey('enter')
  }
}
export default { ...basePage, ...searchModule }
