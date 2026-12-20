const demo = document.querySelector(".demo");
const runButton = demo.querySelector(".demo-run");
const output = demo.querySelector(".demo-output");
let runCount = 0;

function runDemo() {
  runCount += 1;
  output.textContent = "Reply sent. Thanks! I’ll reply soon. · Runs " + runCount;
}

runButton.hidden = false;
output.hidden = false;
output.textContent = "Run the demo to see the reply.";
runButton.addEventListener("click", runDemo);
demo.addEventListener("keydown", (event) => {
  if (event.key === "F9" && !event.repeat) {
    event.preventDefault();
    runDemo();
  }
});

