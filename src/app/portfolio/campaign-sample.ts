export const trend = {
  Enquiries: [24, 36, 30, 48, 42, 60],
  Spend: [15000, 18000, 17000, 24000, 21000, 25000],
  Clicks: [440, 600, 530, 780, 710, 940],
};
export const sum = (values: number[]) => values.reduce((total, n) => total + n, 0);
export const number = (n: number) => n.toLocaleString("en-IN");
export const money = (n: number) => "\u20b9" + number(n);
export const leads = sum(trend.Enquiries);
export const spend = sum(trend.Spend);
