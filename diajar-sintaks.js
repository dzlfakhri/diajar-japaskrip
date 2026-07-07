var aran = "Pahri";
console.log(aran);
aran = "Cuplis";
console.log(aran);

let yusuwa = "umurr";
console.log(yusuwa);
yusuwa = 17;
console.log(yusuwa);

const nagara = "NORWEGIYA";
console.log(nagara);

const yuser = {
  name: "Nanang",
  age: 27,
};
console.log(yuser);
yuser.name = "Robet";
console.log(yuser);

function gerit() {
  var geriting = "Assalamu'alaikum";
  console.log(geriting);
}
console.log(gerit);
gerit();

function ngetesReturn() {
  return "Inih adalah yang ditamfilkan dari hasil pungsi return-an.";
}
let returnValue = ngetesReturn();
console.log(returnValue);

function pakeParameter(name) {
  return "Hay, " + name + "!";
}
let greetingMessage = pakeParameter("Robet");
console.log(greetingMessage);

function matematiks(a, b, c, d) {
  return a + b * d / c;
}

const result = matematiks(21, 12, 11, 0.3);
console.log(result);

const ngaran = "Jonn";
console.log(ngaran);
const message = "May nem is ${ngaran} Wikk!";
console.log(message);
const template = `May nem is ${ngaran} Wikk!`;
console.log(template);

const number = `Umur si Jonn Wikk is ${yusuwa} taun`;
console.log(number);





//check type data
console.log(typeof aran); // This will log "string".
console.log(typeof yusuwa); //This will log "number".
console.log(typeof matematiks); // This will log "function".

//String Operations
const str1 = "Heyy";
const str2 = "Antek2 Asing";
const concatenated = str1 + " " + str2; // Concatenation using the + operator.
console.log(concatenated); // This will log "Heyy Antek2 Asing".
console.log(`length dari str1: ${str1.length}`); // This will log the length of str1, which is 5.
const upperCase = str1.toUpperCase(); // Convert str1 to uppercase.
console.log(upperCase); // This will log "HEYY".
const lowerCase = str2.toLowerCase(); // Convert str2 to lowercase.
console.log(lowerCase); // This will log "antek2 asing".
const substring = str1.substring(1, 4); // Extract a substring from str1 starting at index 1 and ending at index 4 (not inclusive).
console.log(substring);
const replaced = str1.replace("Heyy", "Ma'assalamah"); // Replace "Heyy" with "Ma'assalamah" in str1.
console.log(replaced);

console.log(str1[0]);
console.log(str1.charAt(0));

// cara manggil hurup y pada str1 Heyy maka
console.log(str1.charAt(str1.length - 1));

//Object properties and methods
const user_nyu = {
  name: "Cuplis",
  age: 30,
  email: "pahri@cuplis.com",
  address: { city: "Banung", country: "Indonesiya" },
  greet: function () {
    return `Hayy, Manem is ${this.name}`;
  },
};
console.log(user_nyu.greet());
console.log(user_nyu);
delete user_nyu.email; // This will delete the 'email' property from the 'nyu' object.
console.log(user_nyu);

// Operator comparison
const Gupron = 100;
const Wawan = "101";
const Gopur = 100;

console.log("hasil Gupron == Wawan ? ", Gupron == Wawan);
console.log("hasil Gupron === Wawan ? ", Gupron === Wawan);
console.log("hasil Gupron != Wawan ? ", Gupron != Wawan);
console.log("hasil Gupron !== Wawan ? ", Gupron !== Wawan);
console.log("hasil Gupron > Gopur ? ", Gupron > Gopur);
console.log("hasil Gupron < Gopur ? ", Gupron < Gopur);
console.log("hasil Gupron >= Wawan ? ", Gupron >= Wawan);
console.log("hasil Gupron >= Wawan ? ", Gupron <= Gopur);

//If else statement
console.log("if else statement : ", true || false);
console.log("if else statement : ", true && false);
console.log("if else statement : ", !true);
console.log("if else statement : ", !false);
console.log("if else statement : ", !true && false);
console.log("if else statement : ", !true || false);
console.log("if else statement : ", !true || !false);
console.log("if else statement : ", !(1 > 9) || !false);

//Operasi assignment
let Roni = 25;
console.log("nilai Roni sebelum ditambah 25: ", Roni);
Roni += 25;
console.log("nilai Roni setelah ditambah 25: ", Roni);

// Ternary operator
let pesanTernary = 1 == 1 ? "Opsi kahiji anu bijils." : "Opsi kadua anu bijils.";
console.log(pesanTernary);
pesanTernary = 1 == 2 ? "Opsi kahiji anu bijils." : "Opsi kadua anu bijils.";
console.log(pesanTernary);

const umurs = 20;
if (umurs < 13) {
  console.log("Child");
} else if (umurs >= 13 && umurs < 20) {
  console.log("Teenager");
} else if (umurs >= 20 && umurs < 65) {
  console.log("Adult");
} else {
  console.log("Not a child"); //ini akan di print ketika condition diatas tidak terpenuhi
}

const poe = "Kemis";
switch (poe) {
  case "Senen":
    console.log("Ayena poe Senen!");
    break;
  case "Rebo":
    console.log("Ayena poe Rebo!");
    break;
  case "Kemis":
    console.log("Isukan poe Jumaah!");
    break;
  default:
    console.log("Belarti poe naon ie?");
}

// Looping
for (let Aceng = 0; Aceng < 5; Aceng++) {
  console.log(Aceng);
}
console.log("looping lanjutan");
for (let Aceng = 1; Aceng <= 5; Aceng++) {
  console.log(Aceng);
}

const numbers = ["M", "A", "M", "A", "T"];
console.log("numbers.length: ", numbers.length);
console.log("numbers[0]: ", numbers[0]);
console.log("numbers[1]: ", numbers[1]);
console.log("numbers[2]: ", numbers[2]);
console.log("numbers[3]: ", numbers[3]);
console.log("numbers[4]: ", numbers[4]);
console.log("Bijilkan si MAMAT dengan lupings: "); // This will log 'undefined' because there is no element at index 5.
let concatenatedNumbers = "";
for (let Aceng = 0; Aceng < numbers.length; Aceng++) {
  console.log(numbers[Aceng]);
  concatenatedNumbers += numbers[Aceng];
  if (Aceng == numbers.length - 1) {
    console.log("Concatenated Numbers: ", concatenatedNumbers);
  }
}