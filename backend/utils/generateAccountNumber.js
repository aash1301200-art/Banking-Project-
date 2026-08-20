const generateAccountNumber = () => {
  let number = '';
  for (let i = 0; i < 12; i++) {
    number += Math.floor(Math.random() * 10);
  }
  return number;
};

const generateCardNumber = () => {
  let number = '4';
  for (let i = 0; i < 15; i++) {
    number += Math.floor(Math.random() * 10);
  }
  return number;
};

const generateCVV = () => String(Math.floor(100 + Math.random() * 900));

module.exports = { generateAccountNumber, generateCardNumber, generateCVV };