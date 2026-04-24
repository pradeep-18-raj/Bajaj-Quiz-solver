
const BASE_URL = "https://devapigw.vidalhealthtpa.com/srm-quiz-task";
const REG_NO = "RA2311026020023"; 
 
function wait(ms) {
  return new Promise(res => setTimeout(res, ms));
}
 
async function main() {
  const seen = new Set();
  const scores = {};
  for (let poll = 0; poll <= 9; poll++) {
    console.log(`polling ${poll}...`);
    const res = await fetch(`${BASE_URL}/quiz/messages?regNo=${REG_NO}&poll=${poll}`);
    const data = await res.json();
 
    for (const event of data.events) {
      const key = event.roundId + "_" + event.participant;
 
      if (seen.has(key)) continue; 
 
      seen.add(key);
      scores[event.participant] = (scores[event.participant] || 0) + event.score;
    }
    if (poll < 9) {
      console.log("waiting 5 seconds...");
      await wait(5000);
    }
  }
  const leaderboard = Object.entries(scores)
    .map(([participant, totalScore]) => ({ participant, totalScore }))
    .sort((a, b) => b.totalScore - a.totalScore);
 
  const grandTotal = leaderboard.reduce((sum, p) => sum + p.totalScore, 0);
 
  console.log("\nleaderboard:");
  leaderboard.forEach((p, i) => console.log(`  ${i + 1}. ${p.participant} - ${p.totalScore}`));
  console.log("grand total:", grandTotal);
  console.log("\nsubmitting...");
  const submitRes = await fetch(`${BASE_URL}/quiz/submit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ regNo: REG_NO, leaderboard })
  });
 
  const result = await submitRes.json();
  console.log("result:", result);
}
 
main();
