const cultureChoice = localStorage.getItem("cultureChoice");
const propertyChoice = localStorage.getItem("propertyChoice");
const financingChoice = localStorage.getItem("financingChoice");
const pricingChoice = localStorage.getItem("pricingChoice");
const workplaceStructureChoice = localStorage.getItem("WorkplaceStructureChoice");
const tacticChoice = localStorage.getItem("tacticChoice");
const communitiesChoice = localStorage.getItem("communitiesChoice");
const wageModelChoice = localStorage.getItem("wageModelChoice");
const focusChoice = localStorage.getItem("focusChoice");

let hoppeanismScore = 0;
let rothbardianismScore = 0;
let leftRothbardianismScore = 0;
let agorismScore = 0;
let GeoanarchismScore = 0;
let mutualismScore = 0;
let anarchoMonarchismScore = 0;
let egoismScore = 0;
let anarchoFrontierismScore = 0;
let PinkCapitalismScore = 0;

let MinarchismScore = 0;
let geolibertarianismScore = 0;
let marketMinarchoSocialismScore = 0;
let libertarianMonarchismScore = 0;

let hansHermannHoppeScore = 0;
let murrayRothbardScore = 0;
let samuelEdwardKonkinScore = 0;
let benjaminTuckerScore = 0;
let pierreJosephProudhonScore = 0;
let kevinCarsonScore = 0;

if (cultureChoice === "Conservative") {
  hoppeanismScore += 1;
  rothbardianismScore += 1;
  agorismScore += 1;
  GeoanarchismScore += 1;
  anarchoMonarchismScore += 1;
  MinarchismScore += 1;
  geolibertarianismScore += 1;
  libertarianMonarchismScore += 1;
  hansHermannHoppeScore += 1;
  murrayRothbardScore += 1;
  pierreJosephProudhonScore += 1;
  anarchoFrontierismScore += 3;
}
if (cultureChoice === "Traditionalist") {
  hoppeanismScore += 1;
  rothbardianismScore += 1;
  GeoanarchismScore += 1;
  anarchoMonarchismScore += 1;
  MinarchismScore += 1;
  geolibertarianismScore += 1;
  libertarianMonarchismScore += 1;
  hansHermannHoppeScore += 1;
  pierreJosephProudhonScore += 1;
  anarchoFrontierismScore += 3;
}
if (cultureChoice === "Progressive") {
  rothbardianismScore += 1;
  leftRothbardianismScore += 1;
  agorismScore += 1;
  GeoanarchismScore += 1;
  mutualismScore += 1;
  MinarchismScore += 1;
  geolibertarianismScore += 1;
  marketMinarchoSocialismScore += 1;
  samuelEdwardKonkinScore += 1;
  benjaminTuckerScore += 1;
  kevinCarsonScore += 1;
  egoismScore += 3;
  PinkCapitalismScore += 3;
}
if (cultureChoice === "Moderate") {
  rothbardianismScore += 1;
  leftRothbardianismScore += 1;
  agorismScore += 1;
  GeoanarchismScore += 1;
  mutualismScore += 1;
  MinarchismScore += 1;
  geolibertarianismScore += 1;
  marketMinarchoSocialismScore += 1;
  murrayRothbardScore += 1;
  anarchoFrontierismScore += 3;
}
if (propertyChoice === "Lockean Homesteading") {
  hoppeanismScore += 1;
  rothbardianismScore += 1;
  leftRothbardianismScore += 1;
  agorismScore += 1;
  GeoanarchismScore += 1;
  anarchoMonarchismScore += 1;
  MinarchismScore += 1;
  libertarianMonarchismScore += 1;
  hansHermannHoppeScore += 1;
  murrayRothbardScore += 1;
  samuelEdwardKonkinScore += 1;
  anarchoFrontierismScore += 3;
  PinkCapitalismScore += 3;
}
if (propertyChoice === "Constructive Occupancy") {
  leftRothbardianismScore += 1;
  agorismScore += 1;
  GeoanarchismScore += 1;
  geolibertarianismScore += 1;
  samuelEdwardKonkinScore += 1;
  kevinCarsonScore += 1;
  egoismScore += 3;
}
if (propertyChoice === "Occupancy & Use") {
  GeoanarchismScore += 1;
  mutualismScore += 1;
  marketMinarchoSocialismScore += 1;
  benjaminTuckerScore += 1;
  pierreJosephProudhonScore += 1;
  kevinCarsonScore += 1;
  egoismScore += 3;
}
if (financingChoice === "Payment for Usage") {
  hoppeanismScore += 1;
  rothbardianismScore += 1;
  leftRothbardianismScore += 1;
  agorismScore += 1;
  anarchoMonarchismScore += 1;
  MinarchismScore += 1;
  libertarianMonarchismScore += 1;
  hansHermannHoppeScore += 1;
  murrayRothbardScore += 1;
  samuelEdwardKonkinScore += 1;
  anarchoFrontierismScore += 3;
  PinkCapitalismScore += 3;
}
if (financingChoice === "Mutual Bank") {
  leftRothbardianismScore += 1;
  mutualismScore += 1;
  marketMinarchoSocialismScore += 1;
  benjaminTuckerScore += 1;
  pierreJosephProudhonScore += 1;
  kevinCarsonScore += 1;
}
if (financingChoice === "Land Value Tax") {
  GeoanarchismScore += 1;
  geolibertarianismScore += 1;
}
if (pricingChoice === "Profit-Based Supply & Demand") {
  hoppeanismScore += 1;
  rothbardianismScore += 1;
  agorismScore += 1;
  GeoanarchismScore += 1;
  anarchoMonarchismScore += 1;
  MinarchismScore += 1;
  geolibertarianismScore += 1;
  libertarianMonarchismScore += 1;
  hansHermannHoppeScore += 1;
  murrayRothbardScore += 1;
  anarchoFrontierismScore += 3;
  PinkCapitalismScore += 3;
}
if (pricingChoice === "Cost-Driven Supply & Demand") {
  leftRothbardianismScore += 1;
  agorismScore += 1;
  GeoanarchismScore += 1;
  mutualismScore += 1;
  geolibertarianismScore += 1;
  marketMinarchoSocialismScore += 1;
  samuelEdwardKonkinScore += 1;
  benjaminTuckerScore += 1;
  kevinCarsonScore += 1;
}
if (pricingChoice === "Labour Theory of Value") {
  mutualismScore += 1;
  marketMinarchoSocialismScore += 1;
  benjaminTuckerScore += 1;
  pierreJosephProudhonScore += 1;
  kevinCarsonScore += 1;
}
if (workplaceStructureChoice === "Hierarchical") {
  hoppeanismScore += 1;
  rothbardianismScore += 1;
  GeoanarchismScore += 1;
  anarchoMonarchismScore += 1;
  MinarchismScore += 1;
  geolibertarianismScore += 1;
  libertarianMonarchismScore += 1;
  hansHermannHoppeScore += 1;
  murrayRothbardScore += 1;
  PinkCapitalismScore += 3;
}
if (workplaceStructureChoice === "Unionism") {
  rothbardianismScore += 1;
  leftRothbardianismScore += 1;
  GeoanarchismScore += 1;
  MinarchismScore += 1;
  geolibertarianismScore += 1;
  kevinCarsonScore += 1;
}
if (workplaceStructureChoice === "Horizontal Self-Employment") {
  leftRothbardianismScore += 1;
  agorismScore += 1;
  GeoanarchismScore += 1;
  mutualismScore += 1;
  geolibertarianismScore += 1;
  samuelEdwardKonkinScore += 1;
  benjaminTuckerScore += 1;
  kevinCarsonScore += 1;
  egoismScore += 3;
  anarchoFrontierismScore += 3;
}
if (workplaceStructureChoice === "Democratic Workplace") {
  leftRothbardianismScore += 1;
  agorismScore += 1;
  GeoanarchismScore += 1;
  mutualismScore += 1;
  geolibertarianismScore += 1;
  marketMinarchoSocialismScore += 1;
  pierreJosephProudhonScore += 1;
  kevinCarsonScore += 1;
}
if (tacticChoice === "Democracy") {
  hoppeanismScore += 1;
  rothbardianismScore += 1;
  GeoanarchismScore += 1;
  MinarchismScore += 1;
  geolibertarianismScore += 1;
  marketMinarchoSocialismScore += 1;
  libertarianMonarchismScore += 1;
  hansHermannHoppeScore += 1;
  murrayRothbardScore += 1;
  PinkCapitalismScore += 3;
}
if (tacticChoice === "Counter-Economics") {
  rothbardianismScore += 1;
  leftRothbardianismScore += 1;
  agorismScore += 1;
  anarchoMonarchismScore += 1;
  samuelEdwardKonkinScore += 1;
  kevinCarsonScore += 1;
  egoismScore += 3;
  anarchoFrontierismScore += 3;
}
if (tacticChoice === "Gradualism") {
  GeoanarchismScore += 1;
  mutualismScore += 1;
  anarchoMonarchismScore += 1;
  libertarianMonarchismScore += 1;
  hansHermannHoppeScore += 1;
  murrayRothbardScore += 1;
  benjaminTuckerScore += 1;
  pierreJosephProudhonScore += 1;
  kevinCarsonScore += 1;
}
if (tacticChoice === "Revolution") {
  anarchoMonarchismScore += 1;
  egoismScore += 3;
}
if (communitiesChoice === "Covenant Communities") {
  hoppeanismScore += 1;
  rothbardianismScore += 1;
  MinarchismScore += 1;
  hansHermannHoppeScore += 1;
  murrayRothbardScore += 1;
}
if (communitiesChoice === "Atomic Individualism") {
  rothbardianismScore += 1;
  leftRothbardianismScore += 1;
  agorismScore += 1;
  GeoanarchismScore += 1;
  MinarchismScore += 1;
  geolibertarianismScore += 1;
  murrayRothbardScore += 1;
  samuelEdwardKonkinScore += 1;
  benjaminTuckerScore += 1;
  egoismScore += 3;
  anarchoFrontierismScore += 3;
  PinkCapitalismScore += 3;
}
if (communitiesChoice === "Cooperative Communities") {
  leftRothbardianismScore += 1;
  GeoanarchismScore += 1;
  mutualismScore += 1;
  geolibertarianismScore += 1;
  marketMinarchoSocialismScore += 1;
  pierreJosephProudhonScore += 1;
  kevinCarsonScore += 1;
}
if (communitiesChoice === "Symbolic Monarchism") {
  anarchoMonarchismScore += 1;
  libertarianMonarchismScore += 1;
}
if (wageModelChoice === "Traditional Wages") {
  hoppeanismScore += 1;
  rothbardianismScore += 1;
  agorismScore += 1;
  GeoanarchismScore += 1;
  anarchoMonarchismScore += 1;
  MinarchismScore += 1;
  geolibertarianismScore += 1;
  libertarianMonarchismScore += 1;
  hansHermannHoppeScore += 1;
  murrayRothbardScore += 1;
  PinkCapitalismScore += 3;
}
if (wageModelChoice === "Profit-Based Earnings") {
  leftRothbardianismScore += 1;
  agorismScore += 1;
  GeoanarchismScore += 1;
  mutualismScore += 1;
  anarchoMonarchismScore += 1;
  MinarchismScore += 1;
  geolibertarianismScore += 1;
  marketMinarchoSocialismScore += 1;
  libertarianMonarchismScore += 1;
  hansHermannHoppeScore += 1;
  murrayRothbardScore += 1;
  samuelEdwardKonkinScore += 1;
  benjaminTuckerScore += 1;
  pierreJosephProudhonScore += 1;
  kevinCarsonScore += 1;
  egoismScore += 3;
  anarchoFrontierismScore += 3;
}

let anarchistScore;
let nonAnarchistScore;
let personalityScore;
let anarchistClosestMatch;
let nonAnarchistClosestMatch;
let personalityClosestMatch;

if(focusChoice === "none") {
  anarchistScore = {
    "Hoppeanism": hoppeanismScore,
    "Rothbardianism": rothbardianismScore,
    "Left-Rothbardianism": leftRothbardianismScore,
    "Agorism": agorismScore,
    "Geoanarchism": GeoanarchismScore,
    "Mutualism": mutualismScore,
    "Anarcho-Monarchism": anarchoMonarchismScore
  };
  anarchistClosestMatch = Object.entries(anarchistScore)
  .sort((a, b) => b[1] - a[1])[0][0];
  
  nonAnarchistScore = {
    "Minarchism": MinarchismScore,
    "Geolibertarianism": geolibertarianismScore,
    "Market Minarcho-Socialism": marketMinarchoSocialismScore,
    "Libertarian Monarchism": libertarianMonarchismScore
  };
  nonAnarchistClosestMatch = Object.entries(nonAnarchistScore)
  .sort((a, b) => b[1] - a[1])[0][0];

  personalityScore = {
    "Hans-Hermann Hoppe": hansHermannHoppeScore,
    "Murray Rothbard": murrayRothbardScore,
    "Samuel Edward Konkin": samuelEdwardKonkinScore,
    "Benjamin Tucker": benjaminTuckerScore,
    "Pierre-Joseph Proudhon": pierreJosephProudhonScore,
    "Kevin Carson": kevinCarsonScore
  };
  personalityClosestMatch = Object.entries(personalityScore)
  .sort((a, b) => b[1] - a[1])[0][0];
}
else if (focusChoice === "Egoism" || focusChoice === "Anarcho-Frontierism" || focusChoice === "Pink Capitalism") {
  if (focusChoice === "Egoism") {
    egoismScore += 3;
  }
  else if (focusChoice === "Anarcho-Frontierism") {
    anarchoFrontierismScore += 3;
  }
  else if (focusChoice === "Pink Capitalism") {
    PinkCapitalismScore += 3;
  }
  anarchistScore = {
    "Hoppeanism": hoppeanismScore,
    "Rothbardianism": rothbardianismScore,
    "Left-Rothbardianism": leftRothbardianismScore,
    "Agorism": agorismScore,
    "Geoanarchism": GeoanarchismScore,
    "Mutualism": mutualismScore,
    "Anarcho-Monarchism": anarchoMonarchismScore,
    "Egoism": egoismScore,
    "Anarcho-Frontierism": anarchoFrontierismScore,
    "Pink Capitalism": PinkCapitalismScore
  };
  anarchistClosestMatch = Object.entries(anarchistScore)
  .sort((a, b) => b[1] - a[1])[0][0];
  
  if (focusChoice != "Egoism") {
    nonAnarchistScore = {
    "Minarchism": MinarchismScore,
    "Geolibertarianism": geolibertarianismScore,
    "Market Minarcho-Socialism": marketMinarchoSocialismScore,
    "Libertarian Monarchism": libertarianMonarchismScore
  };
  nonAnarchistClosestMatch = Object.entries(nonAnarchistScore)
  .sort((a, b) => b[1] - a[1])[0][0];
  }
  else {
    nonAnarchistClosestMatch = "Objectivism"
  }
  personalityScore = {
    "Hans-Hermann Hoppe": hansHermannHoppeScore,
    "Murray Rothbard": murrayRothbardScore,
    "Samuel Edward Konkin": samuelEdwardKonkinScore,
    "Benjamin Tucker": benjaminTuckerScore,
    "Pierre-Joseph Proudhon": pierreJosephProudhonScore,
    "Kevin Carson": kevinCarsonScore
  };
  personalityClosestMatch = Object.entries(personalityScore)
  .sort((a, b) => b[1] - a[1])[0][0];
}
if (anarchistClosestMatch === "Geoanarchism" && financingChoice != "Land Value Tax") {
  anarchistClosestMatch = Object.entries(anarchistScore)
  .sort((a, b) => b[1] - a[1])[1][0];
}
if (nonAnarchistClosestMatch === "Geolibertarianism" && financingChoice != "Land Value Tax") {
  nonAnarchistClosestMatch = Object.entries(nonAnarchistScore)
  .sort((a, b) => b[1] - a[1])[1][0];
}

let anarchistClosest = document.querySelector("#anarchistClosest")
anarchistClosest.textContent = anarchistClosestMatch

const cultureSymbol = {
  "Conservative": "pictures/conservative.svg",
  "Traditionalist": "pictures/traditionalist.svg",
  "Progressive": "pictures/progressive.svg",
  "Moderate": "pictures/moderate.svg"
}
const propertySymbol = {
  "Lockean Homesteading": "pictures/lockean homesteading.svg",
  "Constructive Occupancy": "pictures/constructive occupancy.svg",
  "Occupancy & Use": "pictures/occupancy and use.svg"
}
const financingSymbol = {
  "Payment for Usage": "pictures/payment for usage.svg",
  "Mutual Bank": "pictures/mutual credit.svg",
  "Land Value Tax": "pictures/land-value-tax.svg"
}
const pricingSymbol = {
  "Profit-Based Supply & Demand": "pictures/Profit Based Supply and Demand.svg",
  "Cost-Driven Supply & Demand": "pictures/cost driven supply and demand.svg",
  "Labour Theory of Value": "pictures/labour theory of value.svg"
}
const workplaceStructureSymbol = {
  "Hierarchical": "pictures/hierarchial.svg",
  "Unionism": "pictures/unionism.svg",
  "Horizontal Self-Employment": "pictures/horizontal self employment.svg",
  "Democratic Workplace": "pictures/democratic workplace.svg"
}
const tacticSymbol = {
  "Democracy": "pictures/democracy.svg",
  "Counter-Economics": "pictures/counter economics.svg",
  "Gradualism": "pictures/gradualism.svg",
  "Revolution": "pictures/revolution.svg"
}
const communitiesSymbol = {
  "Covenant Communities": "pictures/covenant communities.svg",
  "Atomic Individualism": "pictures/atomic Individualism.svg",
  "Cooperative Communities": "pictures/cooperative communities.svg",
  "Symbolic Monarchism": "pictures/symbolic monarchism.svg"
}
const wageModelSymbol = {
  "Traditional Wages": "pictures/traditional wages.svg",
  "Profit-Based Earnings": "pictures/profit based wages.svg"
}

const vs1 = document.querySelector("#vs1");
const vs2 = document.querySelector("#vs2");
const vs3 = document.querySelector("#vs3");
const vs4 = document.querySelector("#vs4");
const vs5 = document.querySelector("#vs5");
const vs6 = document.querySelector("#vs6");
const vs7 = document.querySelector("#vs7");
const vs8 = document.querySelector("#vs8");
const vt1 = document.querySelector("#vt1");
const vt2 = document.querySelector("#vt2");
const vt3 = document.querySelector("#vt3");
const vt4 = document.querySelector("#vt4");
const vt5 = document.querySelector("#vt5");
const vt6 = document.querySelector("#vt6");
const vt7 = document.querySelector("#vt7");
const vt8 = document.querySelector("#vt8");

vs1.src = cultureSymbol[cultureChoice];
vt1.textContent = cultureChoice;
vs2.src = propertySymbol[propertyChoice];
vt2.textContent = propertyChoice;
vs3.src = financingSymbol[financingChoice];
vt3.textContent = financingChoice;
vs4.src = pricingSymbol[pricingChoice];
vt4.textContent = pricingChoice;
vs5.src = workplaceStructureSymbol[workplaceStructureChoice];
vt5.textContent = workplaceStructureChoice;
vs6.src = tacticSymbol[tacticChoice];
vt6.textContent = tacticChoice;
vs7.src = communitiesSymbol[communitiesChoice];
vt7.textContent = communitiesChoice;
vs8.src = wageModelSymbol[wageModelChoice];
vt8.textContent = wageModelChoice;