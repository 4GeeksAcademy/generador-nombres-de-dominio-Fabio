const pronouns = ["the", "our"];
const adjectives = ["great", "big"];
const nouns = ["jogger", "racoon"];

for (let p of pronouns) {
  for (let a of adjectives) {
    for (let n of nouns) {
      console.log(`${p}${a}${n}.com`);
    }
  }
}
