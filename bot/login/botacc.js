/**
 * botacc.js — Cookie-only login helper (clean open version)
 *
 * The original file was obfuscated email/password Facebook login.
 * This project uses account.txt cookies only for 100% stable login.
 *
 * Exported function names are kept so login.js / accountswitch.js
 * do not crash. They return clear errors if email-login is attempted.
 */

"use strict";

const MSG =
  "Email/password login is disabled. Put Facebook cookies (JSON array) in account.txt and restart the bot.";

/**
 * @param {{ email?: string, password?: string, userAgent?: string }} _credentials
 * @param {string|null} _twoFactorCode
 * @returns {Promise<{ cookies: any[], requires2FA?: boolean }>}
 */
async function getBotAccountCookies(_credentials, _twoFactorCode) {
  throw new Error(MSG);
}

/**
 * @param {any} _loginResult
 * @param {string|null} _twoFactorCode
 * @param {Function} _retry2FA
 * @returns {Promise<{ success: boolean, cookies?: any[] }>}
 */
async function handle2FAFlow(_loginResult, _twoFactorCode, _retry2FA) {
  return {
    success: false,
    cookies: []
  };
}

module.exports = {
  getBotAccountCookies,
  handle2FAFlow
};
