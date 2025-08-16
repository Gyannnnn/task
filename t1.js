function solution(D) {
  const days = ["monDay", "tuesDay", "wednesDay", "thursDay", "friDay", "saturDay", "sunDay"];
  const sums = Object.fromEntries(days.map((d) => [d, null]));
  for (const dateStr in D) {
    const dayName = days[(new Date(dateStr).getUTCDay() + 6) % 7];
    sums[dayName] = (sums[dayName] ?? 0) + D[dateStr];
  }

  for (let i = 0; i < days.length; i++) {
    if (sums[days[i]] === null) {
      let prev = (i - 1 + days.length) % days.length;
      let next = (i + 1) % days.length;

      while (sums[days[prev]] === null)
        prev = (prev - 1 + days.length) % days.length;
      while (sums[days[next]] === null) next = (next + 1) % days.length;

      sums[days[i]] = Math.floor((sums[days[prev]] + sums[days[next]]) / 2);
    }
  }

  return sums;
}

console.log(
  solution({
    "2020-01-01": 4,
    "2020-01-02": 4,
    "2020-01-03": 6,
    "2020-01-04": 8,
    "2020-01-05": 2,
    "2020-01-06": -6,
    "2020-01-07": 2,
    "2020-01-08": -2,
  })
);

console.log(
  solution({
    "2020-01-01": 6,
    "2020-01-04": 12,
    "2020-01-05": 14,
    "2020-01-06": 2,
    "2020-01-07": 4,
  })
);
