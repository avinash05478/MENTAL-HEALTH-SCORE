// Categories copied from api.py. Keep both files in sync.
const f = (name, label, type, extra = {}) => ({ name, label, type, ...extra });
const hours = (name, label, max) => f(name, label, "range", { min: 0, max, step: 0.5 });

export const SECTIONS = [
  { title: "Profile", fields: [
    f("Age", "Age", "number", { min: 11, max: 100, step: 1 }),
    f("Gender", "Gender", "select", { options: ["Male", "Female"] }),
    f("Country", "Country", "suggest", { options: ["India", "USA", "Canada", "Australia", "UK", "Germany", "Mexico", "Turkey", "France", "Other"] }),
    f("Academic_Level", "Academic level", "select", { options: ["High School", "Undergraduate", "Graduate"] }),
  ]},
  { title: "Digital habits", fields: [
    f("Most_Used_Platform", "Most used platform", "select", { options: ["Instagram", "Facebook", "YouTube", "WhatsApp", "Snapchat", "Twitter", "LinkedIn", "TikTok", "LINE", "KakaoTalk", "VKontakte", "WeChat"] }),
    f("Purpose_Of_Use", "Primary purpose", "select", { options: ["Entertainment", "Education", "Networking", "News"] }),
    f("Daily_Unlocks", "Daily phone unlocks", "number", { min: 0, step: 1 }),
    hours("Avg_Daily_Usage_Hours", "Screen time", 24),
  ]},
  { title: "Lifestyle and stress", fields: [
    hours("Study_Hours", "Study", 24),
    hours("Physical_Activity_Hours", "Physical activity", 24),
    hours("Sleep_Hours_Per_Night", "Sleep", 24),
    f("Stress_Level", "Stress level", "buttons", { options: ["Low", "Medium", "High", "Very High"] }),
  ]},
];
export const FIELDS = SECTIONS.flatMap((s) => s.fields);
export const DEFAULTS = { Avg_Daily_Usage_Hours: 4, Study_Hours: 3, Physical_Activity_Hours: 1, Sleep_Hours_Per_Night: 7 };
