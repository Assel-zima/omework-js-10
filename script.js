// 1.calculateAveragePages
function calculateAveragePages(books) {
  if (!Array.isArray(books) || books.length === 0) {
    return 0;
  }

  let totalPages = 0;
  let count = 0;

  for (let i = 0; i < books.length; i++) {
    if (typeof books[i].numberOfPages === "number") {
      totalPages += books[i].numberOfPages;
      count++;
    }
  }

  if (count === 0) {
    return 0;
  }

  return totalPages / count;
}

// console.log("Среднее количество страниц:", calculateAveragePages(books));

// 2.repeatString
function repeatString(str, n) {
  if (typeof str !== "string" || typeof n !== "number") {
    return "";
  }

  if (n <= 0) {
    return "";
  }

  let result = "";

  for (let i = 0; i < n; i++) {
    result += str;
  }

  return result;
}

// console.log("repeatString test:", repeatString("hello", 3));

// 3. calculateAverage
function calculateAverage(numbers) {
  if (!Array.isArray(numbers) || numbers.length === 0) {
    return 0;
  }

  let sum = 0;
  let count = 0;

  for (let i = 0; i < numbers.length; i++) {
    if (typeof numbers[i] === "number") {
      sum += numbers[i];
      count++;
    }
  }

  if (count === 0) {
    return 0;
  }

  return sum / count;
}

// 4. countEvenNumbers
function countEvenNumbers(numbers) {
  if (!Array.isArray(numbers)) {
    return [];
  }

  let evenNumbers = [];

  for (let i = 0; i < numbers.length; i++) {
    if (typeof numbers[i] === "number" && numbers[i] % 2 === 0) {
      evenNumbers.push(numbers[i]);
    }
  }

  return evenNumbers;
}
