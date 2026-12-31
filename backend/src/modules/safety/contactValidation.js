function isValidPhoneNumber(value) {
  if (typeof value !== 'string' || !/^\+?[0-9\s().-]+$/.test(value.trim())) {
    return false;
  }

  const digitCount = value.replace(/\D/g, '').length;
  return digitCount >= 7 && digitCount <= 15;
}

function validateContact(input) {
  const errors = {};
  const name = typeof input?.name === 'string' ? input.name.trim() : '';
  const relationship =
    typeof input?.relationship === 'string' ? input.relationship.trim() : '';
  const phone = typeof input?.phone === 'string' ? input.phone.trim() : '';

  if (!name) {
    errors.name = 'Name is required.';
  }
  if (!relationship) {
    errors.relationship = 'Relationship is required.';
  }
  if (!isValidPhoneNumber(phone)) {
    errors.phone = 'Phone number must contain 7 to 15 digits.';
  }

  return {
    errors,
    value: {
      name,
      relationship,
      phone,
      phoneLabel:
        typeof input?.phoneLabel === 'string' ? input.phoneLabel.trim() : '',
      sourceContactId:
        typeof input?.sourceContactId === 'string'
          ? input.sourceContactId.trim()
          : null,
    },
  };
}

module.exports = { isValidPhoneNumber, validateContact };
