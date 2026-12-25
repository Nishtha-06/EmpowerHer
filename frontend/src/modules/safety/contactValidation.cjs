function isValidPhoneNumber(value) {
  if (typeof value !== 'string' || !/^\+?[0-9\s().-]+$/.test(value.trim())) {
    return false;
  }

  const digitCount = value.replace(/\D/g, '').length;
  return digitCount >= 7 && digitCount <= 15;
}

module.exports = { isValidPhoneNumber };
