function isIPv4Address(inputString) {
  console.log("Checking IP:", inputString);
  const parts = inputString.split(".");

  if (parts.length !== 4) {
    return false;
  }

  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];

    if (part === "" || isNaN(part) || !/^\d+$/.test(part)) {
      return false;
    }

    const number = Number(part);

    if (number < 0 || number > 255) {
      return false;
    }
  }

  return true;
}

console.log(isIPv4Address("172.16.254.1"));
console.log(isIPv4Address("172.316.254.1"));
console.log(isIPv4Address(".254.255.1"));
