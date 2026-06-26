const browserName = "Chrome";

function getBrowserName(browserName) {
  if (browserName === "Chrome") {
    console.log("browser is chrome");
    let browserName = "FF"; //since it is in the if block not able to read the browserName which is inside the if block
    //var browserName = "FF"; (leaked data outside if block)
  }
  console.log(browserName);
}

getBrowserName(browserName);
