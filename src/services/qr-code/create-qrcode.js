import prompt from "prompt";
import PromptSchemaQRCode from "../../schema-prompts/prompt-schema-qrcode.js";
import handleQRCode from "./handle-qrcode.js";

async function createQRCode () {
  prompt.get(PromptSchemaQRCode, handleQRCode);

  prompt.start();
};

export default createQRCode;