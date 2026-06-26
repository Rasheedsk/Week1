let s = "Hello World";

let s2 = s.split(" ");

console.log(`The last word is ${s2.at(-1)} with length ${s2.at(-1).length}`);

//---------------------------------------------

let s3 = " fly me to the moon ";

let s4 = s3.trim();

let s5 = s4.split(" ");

console.log(`The last word is ${s5.at(-1)} with length ${s5.at(-1).length}`);

//---------------------------

function isAnagram(word1, word2) {
  let newWord1 = word1.toLowerCase();
  let newWord2 = word2.toLowerCase();

  let sortedWord1 = newWord1.split("").sort().join("");
  let sortedWord2 = newWord2.split("").sort().join("");

  if (sortedWord1 === sortedWord2) {
    console.log("Given strings are Anagram");
  } else {
    console.log("Given strings are not Anagram");
  }
}

isAnagram("Rasheeda", "raasheed");
