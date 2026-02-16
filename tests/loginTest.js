import homePage from '../pages/homePage'

fixture`Login Test`
  .beforeEach(async t => {
    await homePage.goto()
  })

test('Search input is visible', async t => {
  await t.expect(homePage.searchInput.visible).ok()
})
