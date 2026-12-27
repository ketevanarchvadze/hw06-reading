// კითხვის ერთი კვირა. რამდენ დღეში წავიკითხავთ 200 გვერდიან წიგნს, დღეში 15 გვერდით

let totalPages = 0;
let daysOver13 = 0;

// for ციკლი 1-დან 7-მდე დღეებზე
for (let day = 1; day <= 7; day++) {
  // მე-4 დღე დასვენების დღეა
  if (day === 4) {
    continue;
  }

  // პირველ დღეს ვკითხულობთ 11 გვერდს, ყოველ მომდევნო დღეს ერთით მეტს
  let pagesToday = 10 + day;
  totalPages += pagesToday;

  // 13-ზე მეტგვერდიანი დღეების დათვლა
  if (pagesToday > 13) {
    daysOver13++;
  }
}

// საშუალოს გამოთვლა 
let averagePages = totalPages / 6;

console.log("სულ წაკითხული გვერდები:", totalPages);
console.log("13-ზე მეტი გვერდი წავიკითხე დღეების რაოდენობა:", daysOver13);
console.log("საშუალო გვერდები დღეში:", averagePages);

// 200-გვერდიანი წიგნის წაკითხვის დღეების გამოთვლა (დღეში 15 გვერდით)
let bookPages = 0;
let daysNeeded = 0;

while (bookPages < 200) {
  bookPages += 15;
  daysNeeded++;
}

console.log("200-გვერდიანი წიგნის წასაკითხად საჭირო დღეები:", daysNeeded);