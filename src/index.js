import prompt from "prompt";

import PromptSchemaMain from "./schema-prompts/prompt-schema-main.js"
import createQRCode from "./services/qr-code/create-qrcode.js";
import createPassword from "./services/passwrod/create-password.js";

async function main() {
  prompt.get(PromptSchemaMain, async (err, choose) => {
    if(err) console.log(err);
    
    if(choose.select == 1) await createQRCode();
    if(choose.select == 2) await createPassword();
  });

  prompt.start();
};

main();