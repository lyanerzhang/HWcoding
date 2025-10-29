function knapsack(N, V, v, w) {
  const dp = new Array(V + 1).fill(0);
  for (let i = 0; i < N; i++) {
    for (let j = V; j >= v[i]; j--) {
      dp[j] = Math.max(dp[j], dp[j - v[i]] + w[i]);
    }
  }
  return dp[V];
}
console.log(knapsack(3, 4, [4, 2, 3], [4, 2, 3]));
console.log(knapsack(3, 5, [4, 2, 3], [4, 2, 3]));
