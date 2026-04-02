import bcrypt from "bcrypt";
const ROUNDS = 10;
export const hashPassword = (password) => bcrypt.hash(password, ROUNDS);
export const verifyPassword = (password, hash) => bcrypt.compare(password, hash);
//# sourceMappingURL=password.js.map