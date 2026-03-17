function addBorder(picture) {
  const width = picture[0].length + 2;
  const borderRow = "*".repeat(width);

  const bordered = picture.map((row) => "*" + row + "*");

  bordered.unshift(borderRow);
  bordered.push(borderRow);

  return bordered;
}

let result = addBorder(["abc", "def"]);
console.log(result);
