const coolGreeting = (person) => {
  if (person.isCool) {
    return `What is UP ${person.name.toUpperCase()}? How you been doin'?`;
  }
  else {
    return `Greetings ${person.name}, how have you been lately?`;
  }
};
const haveBirthday = (person) => {
  person.age += 1;
  return;
};

const becomeSecretAgent = (person, spyHandle) => {
  delete person.name;
  person.spyHandle = spyHandle;
};

const carMaker = (name, maker, year) => {
  const obj = {
    name,
    maker,
    year,
    needsOilChange: false
  }
  return obj;
};

const weAreNotFriends = (person) => {
  return person.friends.pop();
};

const listHobbies = (person) => {
  for (let i = 0; i < person.hobbies.length; i++) {
    console.log(`${person.name} likes ${person.hobbies[i]}.`);
  }
};

const getNextOpponent = (team) => {

  if (team.matches.length === 0) {
    return null
  } else {
    return team.matches[0].teamName;
  }
};
const listAllKeys = (obj) => {
  const keys = Object.keys(obj);
  return keys;
};

const listAllValues = (obj) => {
  const val = Object.values(obj);
  return val;
};

const convertToMatrix = (arr) => {
  if (arr.length > 0) {
    const keys = Object.keys(arr[0]);
    const matrix = [];
    matrix.push(keys);
    for (let i = 0; i < arr.length; i++) {
      const val = Object.values(arr[i]);
      matrix.push(val)
    }
    return matrix;
  }
  else {
    return arr;
  }
};
console.log(convertToMatrix([]));
module.exports = {
  coolGreeting,
  haveBirthday,
  becomeSecretAgent,
  carMaker,
  weAreNotFriends,
  listHobbies,
  getNextOpponent,
  listAllKeys,
  listAllValues,
  convertToMatrix,
};
