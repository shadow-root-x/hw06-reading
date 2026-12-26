// reading.js - a week of reading

let sum = 0;
let bigDays = 0;
let readingDays = 0;

for (let day = 1; day <= 7; day++) {
  if (day === 4) {
    console.log(`დღე ${day}: დასვენების დღე`);
    continue;
  }

  const pages = 10 + day;
  sum += pages;
  readingDays++;

  if (pages > 13) {
    bigDays++;
  }

  console.log(`დღე ${day}: ${pages} გვერდი (ჯამი: ${sum})`);
}

const average = sum / readingDays;

console.log("\n--- კვირის შეჯამება ---");
console.log(`სულ წაკითხული გვერდები: ${sum}`);
console.log(`დღეები 13-ზე მეტი გვერდით: ${bigDays}`);
console.log(`საშუალო გვერდების რაოდენობა დღეში: ${average.toFixed(2)}`);

let bookPagesRead = 0;
let daysToFinish = 0;
const totalBookPages = 200;

while (bookPagesRead < totalBookPages) {
  bookPagesRead += 15;
  daysToFinish++;
}

console.log("\n--- 200-გვერდიანი წიგნი ---");
console.log(`დღეში 15 გვერდით 200-გვერდიან წიგნს წაიკითხავ ${daysToFinish} დღეში.`);