
// CHANGE THIS TO YOUR FINAL SECRET CODE
const SECRET_CODE = "WESTWOOD";

const inputs = document.querySelectorAll(".code-letter");
const verifyButton = document.getElementById("verifyButton");
const result = document.getElementById("result");

// Automatically move to the next box
inputs.forEach((input, index) => {

    input.addEventListener("input", () => {

        input.value = input.value
            .replace(/[^a-zA-Z]/g, "")
            .toUpperCase()
            .slice(0, 1);

        if (input.value && index < 7) {
            inputs[index + 1].focus();
        }

        result.className = "result";
        result.textContent = "SYSTEM STATUS: CODE IN PROGRESS";

    });

    // Backspace moves to the previous box
    input.addEventListener("keydown", (event) => {

        if (event.key === "Backspace" &&
            !input.value && index > 0) {

            inputs[index - 1].focus();

        }

    });

    // Allow pasting all 8 letters at once
    input.addEventListener("paste", (event) => {

        event.preventDefault();

        const pasted = event.clipboardData
            .getData("text")
            .replace(/[^a-zA-Z]/g, "")
            .toUpperCase()
            .slice(0, 8);

        pasted.split("").forEach((letter, i) => {
            inputs[i].value = letter;
        });

        inputs[Math.min(pasted.length, 7)].focus();

    });

});

// Verify the code
function verifyCode() {

    const enteredCode = Array.from(inputs)
        .map(input => input.value)
        .join("");

    // Check that all 8 letters are entered
    if (enteredCode.length !== 8) {

        result.className = "result error";
        result.textContent = "PLEASE ENTER ALL 8 LETTERS.";

        return;
    }

    // Exact sequence comparison
    if (enteredCode === SECRET_CODE) {

        result.className = "result success";

        result.innerHTML =
            "ACCESS GRANTED!<br>" +
            "MYSTERY SOLVED!<br>" +
            "Congratulations! You have successfully " +
            "completed Westwood High School.";

    } else {

        result.className = "result error";

        result.innerHTML =
            "ACCESS DENIED!<br>" +
            "The code is incorrect. Check your letters " +
            "and their order.";

    }

}

verifyButton.addEventListener("click", verifyCode);
