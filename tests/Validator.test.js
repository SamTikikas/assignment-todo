import { Validator } from "../src/utils/Validator.js";

function testValidator() {
  console.log("Running Validator Tests::");
  try {
    Validator.validateTodoText("Learn JS");
    console.log(" Valid input passed");
  } catch (err) {
    console.error(" Valid input failed: " + err.message);
  }

  try {
    Validator.validateTodoText("");
    console.error(" Empty input should fail");
  } catch (err) {
    console.log(" Empty input correctly failed: " + err.message);
  }
}

testValidator();
