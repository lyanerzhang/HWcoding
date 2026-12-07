function knapsack(W, N, w, v) {
  const dp = new Array(N+1).fill(0).map(() => new Array(W+1).fill(0))
  for (let i = 1; i <= N; i++) {
    for (let j = 1; j <= W; j++) {
      dp[i][j] = Math.max(dp[i-1][j], dp[i-1][W-w[i-1]] + v[i-1])
      console.log("i", i, "j", j, "dp[i][j]", dp[i][j])
    }
  }
  return dp[N][W];
}
console.log(knapsack(4, 3, [2,1,3], [4,2,3]));
