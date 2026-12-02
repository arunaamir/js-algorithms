import { len } from "./len.js";

/**
 * Возвращает новую строку с символами исходной строки в обратном порядке.
 *
 * @param {string} str — исходная строка
 * @returns {string} — перевёрнутая строка
 * @throws {TypeError} — если аргумент не строка
 *
 * @example
 *   reverse('hello'); // 'olleh'
 *   reverse('привет'); // 'тевирп'
 */
export function reverse(str) {
  if (typeof str !== "string") {
    throw new TypeError("Аргумент должен быть строкой");
  }

  let result = "";

  for (let i = len(str) - 1; i >= 0; i--) {
    result += str[i];
  }

  return result;
}
