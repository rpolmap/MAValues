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