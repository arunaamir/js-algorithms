import { len } from "./len.js";

/**
 * Возвращает индекс первого вхождения подстроки search в строку str или -1, если не найдена.
 * Использует наивный посимвольный поиск скользящим окном.
 *
 * @param {string} str — исходная строка, в которой ищем
 * @param {string} search — подстрока, которую ищем
 * @returns {number} — индекс первого вхождения или -1
 * @throws {TypeError} — если любой из аргументов не строка
 *
 * @example
 *   indexOf('hello', 'll'); // 2
 *   indexOf('hello', 'li'); // -1
 */
export function indexOf(str, search) {
  if (typeof str !== "string" || typeof search !== "string") {
    throw new TypeError("Аргументы должны быть строками");
  }

  const strLen = len(str);
  const searchLen = len(search);

  if (searchLen === 0) {
    return 0;
  }

  for (let i = 0; i <= strLen - searchLen; i++) {
    let j = 0;

    for (; j < searchLen; j++) {
      if (str[i + j] !== search[j]) {
        break;
      }
    }

    if (j === searchLen) {
      return i;
    }
  }

  return -1;
}
