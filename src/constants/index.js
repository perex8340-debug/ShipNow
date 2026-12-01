const PRODUCT_STATES = Object.freeze({
  AVAILABLE: 'AVAILABLE',
  OUT_OF_STOCK: 'OUT_OF_STOCK',
  DISCONTINUED: 'DISCONTINUED'
});

const USER_ROLES = Object.freeze({
  ADMIN: 'ADMIN',
  USER: 'USER'
});

module.exports = { PRODUCT_STATES, USER_ROLES };
