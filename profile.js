// ეს სკრიპტი ინახავს მოგონილი ადამიანის პროფილის მონაცემებს და ბეჭდავს მათ ტიპებს
const fullName = "Giorgi Beridze";
const homeCity = "Tbilisi";
const studyCourse = "10x";
let age = 22;
let completedLectures = 1;
const isActiveMember = true;
// მოგვიანებით მეორე ლექცია დაასრულა
completedLectures = completedLectures + 1;
console.log(`Hi, I am ${fullName}, I am ${age} years old, I live in ${homeCity}, I study at ${studyCourse}, I have completed ${completedLectures} lectures, and active member status is ${isActiveMember}.`);

    console.log(typeof fullName);
    console.log(typeof completedLectures);
    console.log(typeof isActiveMember);
