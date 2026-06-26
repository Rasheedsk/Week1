function launchBrowser(browserName) {
  if (browserName === "Chrome") {
    console.log("Launching Chrome Browser");
  } else if (browserName === "FF") {
    console.log("Launching FF Browser");
  } else {
    console.log("Unsupported browser, please provide valid browser name");
  }
}

function runTests(testType) {
  switch (testType) {
    case "Smoke":
      console.log("Performing Smoke Testing");
      break;
    case "Sanity":
      console.log("Performing Sanity Testing");
      break;
    case "Regression":
      console.log("Performing Regression Testing");
      break;

    default:
      console.log("Performing Smoke Testing");
      break;
  }
}

launchBrowser("FF");
runTests("Sanityssd");
