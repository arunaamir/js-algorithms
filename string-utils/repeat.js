/**
 * Повторяет строку str указанное количество раз.
 *
 * @param {string} str — строка для повторения
 * @param {number} count — количество повторений
 * @returns {string} — строка, повторённая count раз
 * @throws {TypeError} — если str не строка или count не число (кроме undefined)
 * @throws {RangeError} — если count меньше 0
 *
 * @example
 *   repeat('ab', 3); // 'ababab'
 *   repeat('a', 2.7); // 'aa'
 */
export function repeat(str, count) {
  if (typeof str !== "string") {
    throw new TypeError("Первый аргумент должен быть строкой");
  }

  if (count === undefined) {
    return "";
  }

  if (typeof count !== "number") {
    throw new TypeError("Количество повторений должно быть числом");
  }

  if (count < 0) {
    throw new RangeError("Количество повторений не может быть отрицательным");
  }

  let result = "";
  let i = 0;
  const total = Math.floor(count);

  while (i < total) {
    result += str;
    i++;
  }

  return result;
}
