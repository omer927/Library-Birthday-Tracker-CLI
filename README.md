# Mini Project: Library & Birthday Tracker CLI

## Topic: 
JavaScript Syntax, Variables, Objects, and Date Arithmetic.

## The Objective:
A lightweight Node.js script that manages book borrowing timelines and tracks personal birthdays.

## Pseudocode Algorithm & Data Structures: 

1. **Initialize Data Objects:**
   - `book` object: Contains properties for `title`, `author`, and a `Date` object for the return due date.
   - `info` object: Contains properties for `name`, `age`, a `Date` object for date of birth, and the next upcoming birthday.
2. **Perform Date Arithmetic:**
   - Use current timestamps (`new Date()`) and subtract them from target dates.
   - Convert raw millisecond differences into days using the formula `(1000 * 60 * 60 * 24)`.
   - Use `Math.ceil()` to round up the remaining days.
3. **Output Results:**
   - Log formatted summary sentences to the console using template literals detailing days remaining for book returns and upcoming birthdays.