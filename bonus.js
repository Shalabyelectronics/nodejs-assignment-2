// Assignment 2 — Bonus (3 Grades)
// LeetCode: Kth Missing Positive Number
// https://leetcode.com/problems/kth-missing-positive-number/
//
// Paste the exact code you submitted on LeetCode below.

var findKthPositive = function (arr, k) {
  let prev = 0;
  let missingSoFar = 0;
  let gap = 0;

  for (let num of arr) {
    gap = num - prev - 1;
    if (missingSoFar + gap >= k) {
      return k - missingSoFar + prev;
    }
    missingSoFar += gap;
    prev = num;
  }
  return k - missingSoFar + prev;
};

console.log(findKthPositive([2, 3, 4, 7, 11], 10));

// https://leetcode.com/problems/kth-missing-positive-number/submissions/2206300230
