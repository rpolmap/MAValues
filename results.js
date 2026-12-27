const cultureChoice = localStorage.getItem("cultureChoice");
const propertyChoice = localStorage.getItem("propertyChoice");
const financingChoice = localStorage.getItem("financingChoice");
const pricingChoice = localStorage.getItem("pricingChoice");
const workplaceStructureChoice = localStorage.getItem("workplaceStructureChoice");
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

let anarchistClosestClosed = document.querySelector("#anarchistClosestClosed")
anarchistClosestClosed.textContent = anarchistClosestMatch
let nonAnarchistClosestClosed = document.querySelector("#nonAnarchistClosestClosed")
nonAnarchistClosestClosed.textContent = nonAnarchistClosestMatch
let personalityClosestClosed = document.querySelector("#personalityClosestClosed")
personalityClosestClosed.textContent = personalityClosestMatch
let anarchistClosestOpen = document.querySelector("#anarchistClosestOpen")
anarchistClosestOpen.textContent = anarchistClosestMatch
let nonAnarchistClosestOpen = document.querySelector("#nonAnarchistClosestOpen")
nonAnarchistClosestOpen.textContent = nonAnarchistClosestMatch
let personalityClosestOpen = document.querySelector("#personalityClosestOpen")
personalityClosestOpen.textContent = personalityClosestMatch

const cbox1closed = document.querySelector("#cbox1closed");
const cbox2closed = document.querySelector("#cbox2closed");
const cbox3closed = document.querySelector("#cbox3closed");
const cbox1open = document.querySelector("#cbox1open");
const cbox2open = document.querySelector("#cbox2open");
const cbox3open = document.querySelector("#cbox3open");

cbox1open.style.display = "none";
cbox2open.style.display = "none";
cbox3open.style.display = "none";

function boxExpand() {
  cbox1closed.style.display = "none";
  cbox2closed.style.display = "none";
  cbox3closed.style.display = "none";
  cbox1open.style.display = "";
  cbox2open.style.display = "";
  cbox3open.style.display = "";
}
function boxClose() {
  cbox1closed.style.display = "";
  cbox2closed.style.display = "";
  cbox3closed.style.display = "";
  cbox1open.style.display = "none";
  cbox2open.style.display = "none";
  cbox3open.style.display = "none";
}

const anarchistFlagList = {
  "Hoppeanism": "ideologies/hoppeanism.png",
  "Rothbardianism": "ideologies/rothbardianism.png",
  "Left-Rothbardianism": "ideologies/left rothbardianism.jpg",
  "Agorism": "ideologies/agorism.png",
  "Geoanarchism": "ideologies/geoanarchism.png",
  "Mutualism": "ideologies/mutualism.jpg",
  "Anarcho-Monarchism": "ideologies/anarcho monarchism.png",
  "Egoism": "ideologies/egoism.webp",
  "Anarcho-Frontierism": "ideologies/an-frontierism.png",
  "Pink Capitalism": "ideologies/pink capitalism.svg"
}
const nonAnarchistFlagList = {
  "Minarchism": "ideologies/minarchism.png",
  "Geolibertarianism": "ideologies/geolibertarianism.png",
  "Market Minarcho-Socialism": "ideologies/market minarcho-socialism.svg",
  "Libertarian Monarchism": "ideologies/libertarian monarchism.png",
  "Objectivism": "ideologies/objectivism.png"
}
const personalityImageList = {
  "Hans-Hermann Hoppe": "personalities/hoppe.jpg",
  "Murray Rothbard": "personalities/rothbard.jpg",
  "Samuel Edward Konkin": "personalities/konkin.jpg",
  "Benjamin Tucker": "personalities/tucker.jpg",
  "Pierre-Joseph Proudhon": "personalities/proudhon.jpg",
  "Kevin Carson": "personalities/carson.jpg"
}

const anarchistFlag = document.querySelector("#anarchistFlag");
anarchistFlag.src = anarchistFlagList[anarchistClosestMatch];
const nonAnarchistFlag = document.querySelector("#nonAnarchistFlag");
nonAnarchistFlag.src = nonAnarchistFlagList[nonAnarchistClosestMatch];
const personalityImage = document.querySelector("#personalityImage");
personalityImage.src = personalityImageList[personalityClosestMatch];

const anarchistDescContent = {
  "Hoppeanism": "A right-wing libertarian movement rooted in Hans-Hermann Hoppe’s writings that replaces state governance with private, gated \"covenant communities\" enforcing strict, socially conservative rules through property ownership and exclusionary contracts.",
  "Rothbardianism": "The foundational theory of modern anarcho-capitalism, developed by Murray Rothbard, which seeks to privatize all state functions—including courts, police, and infrastructure—into competing free-market businesses.",
  "Left-Rothbardianism": "A faction of market anarchists who use Rothbard’s private-property framework to critique corporate monopolies, state subsidies, and big business, aligning culturally with the political left.",
  "Agorism": "A practical, non-violent activist strategy pioneered by Samuel Edward Konkin III that attempts to starve the state of tax revenue by conducting everyday business in untaxed cash, crypto, and grey-market networks.",
  "Geoanarchism": "A stateless economic model based on Henry George’s ideas, where individuals keep the full value of their labor and buildings, while the rental value of raw land is shared to prevent land monopolies without a central government.",
  "Mutualism": "The oldest school of modern anarchism, founded by Pierre-Joseph Proudhon, which advocates replacing state-backed banks and corporations with worker cooperatives, local credit unions, and direct, non-monopolistic trade.",
  "Anarcho-Monarchism": "A fringe philosophical concept that imagines a society with no bureaucracy, taxes, or laws, relying instead on a powerless, traditional figurehead to prevent politicians from seizing control.",
  "Egoism": "A radical anti-authoritarian philosophy stemming from 19th-century thinker Max Stirner that urges individuals to disregard laws, nationalism, and moral duties whenever they conflict with personal autonomy and self-interest.",
  "Anarcho-Frontierism": "A subculture of libertarianism focused on escaping government jurisdiction by moving to unregulated physical or digital frontiers—such as seasteads, off-grid homesteads, or future private space colonies.",
  "Pink Capitalism": "A real-world socioeconomic phenomenon where corporations and free markets actively cater to LGBTQ+ consumers and workers, driven by purchasing power rather than government mandates."
}
const nonAnarchistDescContent = {
  "Minarchism": "A libertarian philosophy that seeks to minimize the size and scope of government, limiting it to essential functions such as protecting individual rights, enforcing contracts, and maintaining law and order.",
  "Geolibertarianism": "A political ideology that combines libertarian principles with the ideas of Henry George, advocating for the collection of land rent to fund public goods while maintaining individual liberty and private property rights.",
  "Market Minarcho-Socialism": "A hybrid economic system that blends elements of socialism and market economics, advocating for a minimal state that ensures social welfare while allowing for private enterprise and market competition.",
  "Libertarian Monarchism": "A political theory that envisions a society where a monarch serves as a symbolic figurehead with limited powers, while the government operates under libertarian principles, emphasizing individual freedom and minimal state intervention.",
  "Objectivism": "A philosophy developed by Ayn Rand that holds that reality exists independently of human feelings, reason is the only way to understand it, and pursuing one's own happiness through productive achievement and free-market capitalism is the highest moral purpose."
}
const personalityDescContent = {
  "Hans-Hermann Hoppe": "A German-American economist and libertarian theorist known for his work on property rights, argumentation ethics, and the concept of \"covenant communities\" as a means of achieving a stateless society.",
  "Murray Rothbard": "An American economist, historian, and political theorist who was a leading figure in the development of modern libertarianism and anarcho-capitalism, advocating for the complete privatization of government functions.",
  "Samuel Edward Konkin": "An American libertarian philosopher and activist who developed the theory of agorism, promoting counter-economic activity as a means to achieve a stateless society.",
  "Benjamin Tucker": "An American individualist anarchist and publisher who advocated for free-market socialism, mutualism, and the abolition of state intervention in economic affairs.",
  "Pierre-Joseph Proudhon": "A French philosopher and socialist who is considered one of the founders of modern anarchism, advocating for mutualism, workers' self-management, and the critique of private property.",
  "Kevin Carson": "An American economist and libertarian theorist who focuses on mutualism, market anarchism, and critiques of corporate capitalism, emphasizing decentralized economic structures and cooperative ownership."
}

let anarchistDesc = document.querySelector("#anarchistDesc")
anarchistDesc.textContent = anarchistDescContent[anarchistClosestMatch]
let nonAnarchistDesc = document.querySelector("#nonAnarchistDesc")
nonAnarchistDesc.textContent = nonAnarchistDescContent[nonAnarchistClosestMatch]
let personalityDesc = document.querySelector("#personalityDesc")
personalityDesc.textContent = personalityDescContent[personalityClosestMatch]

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