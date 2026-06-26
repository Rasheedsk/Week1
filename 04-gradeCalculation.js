function StudentScore(score) {
  switch (true) {
    case score >= 80 && score <= 100:
      console.log("Distinction");
      break;
    case score >= 60 && score < 80:
      console.log("Average");
      break;
    case score >= 0 && score < 60:
      console.log("Poor");
      break;
    default:
      console.log("Provide valid score");
      break;
  }
}

StudentScore(707);
