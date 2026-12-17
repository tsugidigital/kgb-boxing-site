/* KGB Boxing Gym: the real facts, in one place, shared by all three demo designs.
   Source: kierangormanboxing.co.uk (price list, meet the team) and @kierangormanboxinggym posts, Dec 2026.
   Anything we do NOT know is null and shows on the page as a marked placeholder. Never fill these in by guessing. */
(function () {
  const S3 = "https://s3.eu-west-2.amazonaws.com/sixcircles.production/uploads/profile_imgs/users/180/";
  const px = (id, w = 1600) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

  window.KGB = {
    px,
    name: "Kieran Gorman Boxing",
    short: "KGB",
    est: 2026,
    motto: "Train. Fight. Win.",
    address: "16 Saltmeadows Road, Gateshead",
    postcode: null, // ask Kieran
    phone: null, // ask Kieran
    email: null, // ask Kieran
    instagram: "kierangormanboxinggym",
    igUrl: "https://www.instagram.com/kierangormanboxinggym/",
    dmUrl: "https://ig.me/m/kierangormanboxinggym",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=16+Saltmeadows+Road+Gateshead",
    // Their existing member platform (Six Circles) keeps doing sign-ins and class bookings.
    joinUrl: "https://kierangormanboxing.co.uk/signup",
    signInUrl: "https://kierangormanboxing.co.uk/signin",
    classesUrl: "https://kierangormanboxing.co.uk/events",

    // Price list, word for word from their site.
    plans: [
      { id: "team", name: "Team boxing", price: 50, per: "month", note: "Everything we offer.",
        includes: ["Team boxing classes", "Boxing fundamentals", "Open session boxing", "Saturday sparring", "All fitness classes", "Full gym access"] },
      { id: "women", name: "Women's", price: 35, per: "month", note: "Women's boxing, fitness blast and the Sunday reset.",
        includes: ["Women's boxing", "Women's fitness blast", "Boxing fundamentals", "All fitness classes", "Full gym access"] },
      { id: "fitness", name: "Fitness & fundamentals", price: 35, per: "month", note: "Learn to box and get fit, no sparring.",
        includes: ["Boxing fundamentals", "All fitness classes", "Full gym access"] },
      { id: "gym", name: "Gym only", price: 20, per: "month", note: "Train on your own time.",
        includes: ["Full gym access"] },
    ],
    kids: { name: "Kids membership", price: 20, per: "month", note: "Kids classes only", sessions: ["Wednesdays 17:15 – 18:00", "Saturdays 9:45 – 10:30"] },
    payg: [ { who: "Adults", price: 7 }, { who: "Under 16s", price: 5 } ],
    beginners: { name: "Beginners boxing course", weeks: 6, price: 50, per: "person", when: "Saturdays at 12pm", start: "Starting Jan 9th", spaces: "Ten spaces", extra: "Gym access included",
      points: ["Learn the basics", "Build fitness", "Improve technique", "Build confidence"] },
    pt: [
      { name: "1-1 Personal training", note: "Get in touch for availability. Discounts on block bookings." },
      { name: "Small group PT", note: "Train with a few mates. Get in touch for pricing." },
    ],
    compare: [
      ["Full gym access", 1, 1, 1, 1],
      ["All fitness classes", 1, 1, 1, 0],
      ["Boxing fundamentals", 1, 1, 1, 0],
      ["Women's boxing & fitness blast", 0, 1, 0, 0],
      ["Team boxing classes", 1, 0, 0, 0],
      ["Open session boxing", 1, 0, 0, 0],
      ["Saturday sparring", 1, 0, 0, 0],
    ],

    // December timetable (their poster). kind drives colour/filter only.
    timetableLabel: "December timetable",
    week: [
      { day: "Monday", short: "Mon", classes: [ ["18:00", "19:00", "Boxing Fundamentals", "boxing"], ["19:00", "20:00", "Mixed Fitness", "fitness"] ] },
      { day: "Tuesday", short: "Tue", classes: [ ["12:15", "13:00", "Boxing Fitness", "fitness"], ["18:00", "19:30", "Team Boxing", "boxing"] ] },
      { day: "Wednesday", short: "Wed", classes: [ ["17:15", "18:00", "Kids Boxing", "kids"], ["18:00", "19:00", "Boxing Fundamentals", "boxing"], ["19:00", "20:00", "Mixed Fitness", "fitness"] ] },
      { day: "Thursday", short: "Thu", classes: [ ["12:15", "13:00", "Boxing Fitness", "fitness"], ["18:00", "19:30", "Team Boxing", "boxing"], ["18:45", "19:45", "Women's Fitness Blast", "women"] ] },
      { day: "Friday", short: "Fri", classes: [ [null, null, "Private Team Session", "team"] ] },
      { day: "Saturday", short: "Sat", classes: [ ["08:45", "09:45", "Women's Boxing Fundamentals", "women"], ["09:45", "10:30", "Kids Boxing", "kids"], ["10:30", "11:30", "Team Sparring", "boxing"] ] },
      { day: "Sunday", short: "Sun", classes: [ ["09:00", "09:45", "Women's Sunday Reset", "women", "Must book"] ] },
    ],

    // Coaches, words from their own team page and posts.
    team: [
      { name: "Kieran Gorman", role: "Gym owner & head coach", img: S3 + "9TDpG8UXLZtOMiJzmnQQrTjJHbMIuIQRM6KJcmpn0FcqZTOlXtaCUchbt04MFgud.jpg",
        line: "30+ bouts with experience in boxing and MMA.",
        record: { boxing: "21–9", mma: "3–0" }, // from his Reptyle Hybrid signing poster (Instagram), Dec 2026
        points: ["A strong understanding of training, development and preparation", "Passionate about helping others improve, whatever your goals", "1-1 PT available"] },
      { name: "Lee Turner", role: "Fitness & strength coach", img: S3 + "aHcYK16rHGYP7OgWsvhzDTPCli5RNK6wi9UctMhASfF9oa1N79imhSUyvAVHf4Po.jpg",
        line: "Training since 14, with a bodybuilding background.",
        points: ["Strength & fitness coach", "1-1 PT · Small group PT", "Strength & conditioning"] },
      { name: "Elif Lister", role: "Women's fitness coach", img: S3 + "RGqCBwcv9SNWcLD7PQPbcqbaPxxr4ZpSVdRIA8UgA1DVLhxU0CjmVC1NzV096jXP.jpg",
        line: "Train stronger, feel better.",
        points: ["12+ years training experience", "Strength, fat loss, confidence & mindset", "No pressure, no judgement, no cliques"] },
      { name: "David Cook", role: "Fitness coach", img: S3 + "0Q11wBrF01H4M4hgvj0q5eoruAaOo06MCaYNqtLiJKPoiVEdJPKbRLlR5CQZxano.jpg",
        line: "Age is just a number. Hard work lasts forever.",
        points: ["Started boxing in his 50s", "Going into his 10th bout", "Killer conditioning sessions"] },
      { name: "Matt Earl", role: "Coach", img: S3 + "x1q6VYU9hDHE6ErMZ3SZDFHiCyGNzs2g4OatsSbiD7UgyQEwZq9um45z3m2uEjE8.jpg",
        line: "Hard work. No shortcuts.",
        points: ["A no nonsense approach to training", "Always looking to improve and push those around him", "Private training now available"] },
      { name: "Dan Cranston", role: "High level striker", img: S3 + "TSO054KbEuKQN271GLIGZ9sPhrwbaZFWrteXZS7RNTOWbNqnRHQsB5EaSXvvtkqc.jpg",
        line: "Experience in MMA, boxing & kickboxing.",
        points: ["Fight IQ, technique and performance", "Smart training, smarter fighters", "1-1 PT sessions"] },
    ],

    // What's coming (their own posts). Not on the timetable yet.
    hybox: { name: "HYBOX", when: "Saturday mornings", status: "Register interest", parts: ["Run", "Row", "Ski erg", "Functional fitness"], line: "Fast-paced. Fun. For all fitness levels." },
  };

  // Which class is on right now / next, on the UK clock. Used by all three designs.
  window.KGB.nowNext = function (date = new Date()) {
    const uk = new Date(date.toLocaleString("en-GB", { timeZone: "Europe/London" }).replace(/(\d+)\/(\d+)\/(\d+),/, "$3-$2-$1"));
    const dayIdx = (uk.getDay() + 6) % 7; // Monday = 0
    const mins = uk.getHours() * 60 + uk.getMinutes();
    const toM = (t) => (t ? +t.slice(0, 2) * 60 + +t.slice(3) : null);
    const w = window.KGB.week;
    for (let o = 0; o < 8; o++) {
      const d = (dayIdx + o) % 7;
      for (const c of w[d].classes) {
        const s = toM(c[0]), e = toM(c[1]);
        if (s === null) continue;
        if (o === 0 && mins >= s && mins < e) return { state: "now", day: w[d], cls: c, dayIdx: d };
        if (o > 0 || s > mins) return { state: "next", day: w[d], cls: c, dayIdx: d, today: o === 0, tomorrow: o === 1 };
      }
    }
    return null;
  };
  window.KGB.todayIdx = () => {
    const wd = new Date().toLocaleDateString("en-GB", { weekday: "short", timeZone: "Europe/London" });
    return ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(wd);
  };
})();
