class LoginPage {
  get usernameInput() { return $('~test-Username'); }
  get passwordInput() { return $('~test-Password'); }
  get loginButton()   { return $('~test-LOGIN'); }
  get errorMessage()  { return $('~test-Error message'); }
}
module.exports = new LoginPage();