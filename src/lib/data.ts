export const shop = {
  name: "Mills & Sons",
  legalName: "Mills & Sons (Southwold) Limited",
  familyName: "Mills & Sons & Daughters",
  companyNumber: "08666062",
  street: "23 Market Place",
  town: "Southwold",
  county: "Suffolk",
  postcode: "IP18 6ED",
  phone: "01502 722104",
  phoneHref: "tel:+441502722104",
  email: "millsandsonssouthwold@gmail.com",
  coords: { lat: 52.325856, lng: 1.679613 },
  rating: { score: 4.8, count: 37 },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Mills+%26+Sons+23+Market+Place+Southwold+IP18+6ED",
  mapsEmbed:
    "https://www.google.com/maps?q=Mills+%26+Sons,+23+Market+Place,+Southwold+IP18+6ED&z=17&output=embed",
  socials: [
    { label: "Instagram", handle: "@millsandsonsbutchers", href: "https://www.instagram.com/millsandsonsbutchers/" },
    {
      label: "Facebook",
      handle: "Mills and Sons & Daughters Butchers",
      href: "https://www.facebook.com/people/Mills-and-Sons-Daughters-Butchers/100089650055268/",
    },
    { label: "X", handle: "@mills_and_sons", href: "https://x.com/mills_and_sons" },
  ],
};

/** 0 = Sunday. Hours in Europe/London local time. */
export const hours: { day: string; short: string; open: number | null; close: number | null }[] = [
  { day: "Sunday", short: "Sun", open: null, close: null },
  { day: "Monday", short: "Mon", open: 8, close: 17 },
  { day: "Tuesday", short: "Tue", open: 8, close: 17 },
  { day: "Wednesday", short: "Wed", open: 8, close: 17 },
  { day: "Thursday", short: "Thu", open: 8, close: 17 },
  { day: "Friday", short: "Fri", open: 8, close: 17 },
  { day: "Saturday", short: "Sat", open: 8, close: 17 },
];

export type CounterTab = {
  id: string;
  label: string;
  mask: "cow" | "pig" | "sheep" | "hen" | "knife" | "loaf";
  intro: string;
  source: string;
  items: { name: string; note: string; image?: string }[];
};

export const counter: CounterTab[] = [
  {
    id: "beef",
    label: "Beef",
    mask: "cow",
    intro:
      "Well fed, well hung and smartly butchered. Our beef comes from herds grazing a few miles inland, including Sotherton Beef and Rackham's Red Poll.",
    source: "Sotherton & Red Poll herds, Suffolk",
    items: [
      { name: "Sunday roasting joints", note: "Rolled, tied & ready", image: "/images/sunday-roasting-joints.jpeg" },
      { name: "Steaks", note: "Cut to your thickness", image: "/images/beef-steak.jpeg" },
      { name: "Beef sausages", note: "Made in the shop", image: "/images/beef-sausage.png" },
      { name: "Beef burgers", note: "Made in the shop", image: "/images/beef-burger.png" },
      { name: "Steak skewers", note: "Summer favourite", image: "/images/steak-skewers.jpeg" },
      { name: "Mince & stewing steak", note: "Every day" },
    ],
  },
  {
    id: "pork",
    label: "Pork",
    mask: "pig",
    intro:
      "All our pork is reared on high-welfare farms, not factories. Rare-breed Large Black pigs give that extra few millimetres of fat, and a long, sweet flavour.",
    source: "High-welfare & rare-breed farms",
    items: [
      { name: "Sausages", note: "Made in the shop" },
      { name: "Bacon", note: "Smoked & unsmoked" },
      { name: "Chops on the bone", note: "With a nice bit of fat" },
      { name: "Belly & shoulder", note: "For slow roasting" },
      { name: "Stuffed pork loin", note: "Oven-ready" },
      { name: "Gammon & ham", note: "Whole or sliced" },
    ],
  },
  {
    id: "lamb",
    label: "Lamb",
    mask: "sheep",
    intro:
      "Locally reared lamb, prepared the traditional way. Ask for a Barnsley chop, a boned and rolled shoulder, or a leg of lamb.",
    source: "Locally reared",
    items: [
      { name: "Barnsley chops", note: "A house favourite" },
      { name: "Leg of lamb", note: "Bone-in or boned" },
      { name: "Rolled shoulder", note: "Stuffed on request" },
      { name: "Rack & cutlets", note: "French-trimmed" },
      { name: "Lamb mince", note: "Every day" },
    ],
  },
  {
    id: "poultry",
    label: "Poultry & Game",
    mask: "hen",
    intro:
      "Birds year round, and a good supply of local venison. Order turkey for Christmas at the counter.",
    source: "Local estates & Norfolk",
    items: [
      { name: "Whole chickens", note: "For the Sunday roast" },
      { name: "Local venison", note: "Steaks, burgers, haunch" },
      { name: "Christmas turkey", note: "Order at the counter" },
      { name: "Venison burgers", note: "As good as the beef" },
      { name: "Chicken Kievs", note: "Made in the shop" },
    ],
  },
  {
    id: "oven",
    label: "Ready for the Oven",
    mask: "knife",
    intro:
      "Prepared in the shop and wrapped in paper, so dinner is simply a case of popping it in the oven. Holidaymakers' favourite.",
    source: "Made at No. 23",
    items: [
      { name: "Beef Wellington", note: "Our signature" },
      { name: "Venison Wellington", note: "Rich & seasonal" },
      { name: "Chicken Kiev", note: "Garlic butter" },
      { name: "Stuffed pork loin", note: "Tied & seasoned" },
    ],
  },
  {
    id: "larder",
    label: "Deli & Larder",
    mask: "loaf",
    intro:
      "Meat, bread, cheese and deli all under one roof. A cheese counter, fresh bread and cakes, and a larder of good things to go with your dinner.",
    source: "Deli & cheese counter",
    items: [
      { name: "Cheese counter", note: "Ask what's in today" },
      { name: "Fresh bread", note: "Daily" },
      { name: "Cakes", note: "For the beach" },
      { name: "Haggis from Fife", note: "100-year-old recipe" },
      { name: "White Mausu chilli oils", note: "New in" },
    ],
  },
];



export const suppliers = [
  {
    name: "Sotherton Beef",
    place: "Sotherton",
    miles: "Inland",
    what: "Named on the counter in our early years — ask what's hanging today.",
  },
  {
    name: "Rackham's Red Poll",
    place: "Suffolk",
    miles: "Local",
    what: "Suffolk's native cattle breed, when we can get it.",
  },
  {
    name: "Large Black Pork",
    place: "East Anglia",
    miles: "Local",
    what: "Rare-breed pork from high-welfare farms, not factories.",
  },
  {
    name: "Local Venison",
    place: "Suffolk",
    miles: "In season",
    what: "Steaks, burgers and haunch when the season allows.",
  },
];


export const reviews = [
  {
    quote:
      "I've been coming here for nearly 10 years, every time I visit Southwold. It's the friendliest butcher I've ever been to.",
    who: "Alexander H.",
    where: "Google review",
  },
  {
    quote:
      "Tried the beef Wellington, stuffed pork loin and chicken Kiev. Beautiful to look at, wrapped neatly in paper. Would love to buy everything and bring it home.",
    who: "H. L.",
    where: "Google review",
  },
  {
    quote:
      "We ordered turkey and ham from here for Christmas. The quality is excellent. Their sausages were also delicious, as was the bacon.",
    who: "Sam S.",
    where: "Yelp",
  },
  {
    quote: "As always, excellent quality meats and friendly, helpful service. Not to be missed.",
    who: "John M.",
    where: "Tripadvisor",
  },
  {
    quote: "The standard beef burgers didn't shrink, and the venison burgers were just as good.",
    who: "James S.",
    where: "Google review",
  },
];

export const nav = [
  { href: "#about", label: "About" },
  { href: "#counter", label: "The Counter" },
  { href: "#provenance", label: "Provenance" },
  { href: "#seasons", label: "Christmas" },
  { href: "#visit", label: "Visit" },
];
