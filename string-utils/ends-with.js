import { len } from "./len.js";

/**
 * Проверяет, заканчивается ли строка str подстрокой search.
 *
 * @param {string} str — исходная строка
 * @param {string} search — проверяемая подстрока
 * @returns {boolean} — true если строка заканчивается на search, false если нет
 * @throws {TypeError} — если любой из аргументов не строка
 *
 * @example
 *   endsWith('hello world', 'world'); // true
 *   endsWith('hello world', 'hello'); // false
 *   endsWith('hello', '');            // true
 */
export function endsWith(str, search) {
  if (typeof str !== "string" || typeof search !== "string") {
    throw new TypeError("Аргументы должны быть строками");
  }

  let strLen = len(str);
  let searchLen = len(search);

  if (searchLen > strLen) {
    return false;
  }

  if (searchLen === 0) {
    return true;
  }

  const startIndex = strLen - searchLen;
  for (let i = 0; i < searchLen; i++) {
    if (str[startIndex + i] !== search[i]) {
      return false;
    }
  }
  return true;
}
