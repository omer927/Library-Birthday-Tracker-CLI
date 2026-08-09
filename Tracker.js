
// Inizilized Objects:

let currentDate = new Date();

const book = {
title: "Harry Potter",
author: "J. K. Rowling",
returnBy: new Date(2026, 7, 17)
}

const info = {
name: "Omer",
age: 20,
dateOfBirth: new Date(2006, 5, 7),
nextBirthDate: new Date(2027, 5, 7)
}


// Calculated  dates:

let numDaysTillBookReturn =  book.returnBy - currentDate;
let numDaysTillBirthday = info.nextBirthDate - currentDate;

let daysLeftToReturnBook = numDaysTillBookReturn/(1000 * 60 * 60 * 24);
let daysLeftTillNextBirthdate = numDaysTillBirthday/(1000 * 60 * 60 * 24);

// Output 
console.log(`There are about ${Math.ceil(daysLeftToReturnBook)} days left till I have to return the book ${book.title} written by ${book.author}`);
console.log(`There are about ${Math.ceil(daysLeftTillNextBirthdate)} days left till ${info.name} turns ${(info.age) + 1}`);