// ეს სკრიპტი ინახავს მოგონილი ადამიანის პროფილის მონაცემებს და ბეჭდავს მათ ტიპებს
const fullName = "Giorgi Beridze";
const citi = "Tbilisi";
const course = "10x";
let age = 22;
let completedLectures = 1;
const isActiveMember = true;
// მოგვიანებით მეორე ლექცია დაასრულა
completedLectures = completedLectures + 1;
console.log(`Hi, I am ${fullName}, I am ${age} years old, I live in ${citi}, I study at ${course}, I have completed ${completedLectures} lectures, and active member status is ${isActiveMember}.`);

    console.log(typeof fullName);
    console.log(typeof completedLectures);
    console.log(typeof isActiveMember);
