import { Selector, fixture, test } from 'testcafe'

fixture`Deep Trip Taiwan 登入測試`.page`https://ch933114.github.io/deep-trip-taiwan/#/login`

test('使用者能成功登入', async (t) => {
  const usernameInput = Selector('input[name="email"]')
  const passwordInput = Selector('input[name="password"]')
  const loginButton = Selector('button').withText('登入')

  await t
    .selectText(usernameInput)
    .pressKey('delete')
    .typeText(usernameInput, 'test@gmail.com')
    .selectText(passwordInput)
    .pressKey('delete')
    .typeText(passwordInput, '12345678')
    .click(loginButton)

  await t.expect(Selector('h2').innerText).contains('會員基本資料', { timeout: 5000 })
})
