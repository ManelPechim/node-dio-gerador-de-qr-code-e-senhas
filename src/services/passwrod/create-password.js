import handlePassword from "./handle-password.js";

async function createPassword () {
  const password = await handlePassword();
  console.log(`Password: ${password}`);
};

export default createPassword;