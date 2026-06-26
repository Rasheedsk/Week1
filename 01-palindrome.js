function reverseTheString(name) {
  let newName = name.split("");

  for (let i = newName.length - 1; i >= 0; i--) {
    reverseWord = newName.join("");
  }

  if (newName === reverseWord) {
    console.log("Given word is palindorme");
  } else {
    console.log("Given word is not palindorme");
  }

  console.log(name);
  console.log(reverseWord);
}

reverseTheString("sbobsss");
