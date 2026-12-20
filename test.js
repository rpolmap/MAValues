const categoryId = [
  "culture",
  "property",
  "financing",
  "pricing",
  "workplace structure",
  "tactic",
  "communities",
  "wage model",
  "focus"
];

const questions = [
  "What view on culture should the ideal society have?",
  "How should private property be defined?",
  "How should public property be financed?",
  "How should prices be determined in the free market?",
  "How should the ideal workplace look like?",
  "How should Market Anarchy be reached?",
  "How should towns and settlements look like and work?",
  "How should workers receive payment for their work?",
  "What should the main focus of an individual be?"
];

const cultureAnswers = [
  "We should develop a future with no traditionalist inequality while only keeping non-exploitive cultural elements",
  "We should find a balance between tradition and some traditional views and progress",
  "We should continue scientific progress, but keep traditional views and customs",
  "We should return to the wisdom of the past and reject the weak modern views that damage our bonds"
];
const cultureValues = [
  "Progressive",
  "Moderate",
  "Conservative",
  "Traditionalist"
];

const propertyAnswers = [
  "Private Property is land you homestead or buy and remains yours until you voluntarily transfer ownership of it",
  "Private Property is land you live in, use or actively finance/maintain and can be rehomesteaded by anyone else if you abondon it",
  "There is no private property, only possesion you actively live in or use that can be rehomesteaded by anyone else if you stop using it for yourself"
];
const propertyValues = [
  "Lockean Homesteading",
  "Constructive Occupancy",
  "Occupancy & Use"
];

const financingAnswers = [
  "You should directly or indirecly pay a price set by the property owner for everything you use",
  "Public property should be finananced from a mutual community bank based on voluntary donatations",
  "There should be a Land Value Tax for unimproved property used to finance public property"
];
const financingValues = [
  "Payment for Usage",
  "Mutual Bank",
  "Land Value Tax"
];

const pricingAnswers = [
  "Prices should be set by consumers & sellers competing with each other based on Supply & Demand",
  "Prices will correspond to the cost of production and labour in an absolute free market with little to no space for profit while relying on Supply & Demand",
  "Prices should be based on the time of production and labour needed to produce the product"
];
const pricingValues = [
  "Profit-Based Supply & Demand",
  "Cost-Driven Supply & Demand",
  "Labour Theory of Value"
];

const workplaceStructureAnswers = [
  "Hierarchies should stay intact, as businesses owners should have full control over all their workers",
  "Hierarchies should stay intact with Worker Unions making compromises with company owners over important decisions",
  "The Workplace should become Heterarchical with Workers in certain areas deciding about decisions in their area together",
  "The Workplace should become Heterarchical with Workers democratically deciding over important decisions"
];
const workplaceStructureValues = [
  "Hierarchical",
  "Unionism",
  "Horizontal Self-Employment",
  "Democratic Workplace"
];

const tacticAnswers = [
  "Already existing democratic foundations should be used to gain popularity and reach the ideal system",
  "The State should be dismantled with the help of black markets",
  "We should start a revolution to overthrow the government and reach the ideal system",
  "We should form voluntary communities based on mutual aid that would outperform the state in efficiency and eventually replace it"
];
const tacticValues = [
  "Democracy",
  "Counter-Economics",
  "Revolution",
  "Gradualism"
];

const communitiesAnswers = [
  "There should be communities of people with similar culture and interests living on their own property within the settlement",
  "There should be communities for mutual ownership and financing of public property",
  "There should be loyal community with a symbolic  and voluntary king or queen preserving the culture and caring for the people",
  "Everyone should live on their own property only interfering with others when needed"
];
const communitiesValues = [
  "Covenant Communities",
  "Cooperative Communities",
  "Symbolic Monarchism",
  "Atomic Individualism"
];

const wageModelAnswers = [
  "There should be set monthly or yearly wages a worker receives",
  "Workers should receive wages based on the profit of their company and their role in the company"
];
const wageModelValues = [
  "Traditional Wages",
  "Profit-Based Earnings"
];

const focusAnswers = [
  "Living under a free market and being successful",
  "There should be no duty or morality. Everyone should do whatever they feel is right with no universal right and wrong",
  "Leaving Earth and settling as far from civilization as possible for maximum individual freedom",
  "Absolute worldwide LGBTQ rights and culture incorporated into Capitalism"
];
const focusValues = [
  "none",
  "Egoism",
  "Anarcho-Frontierism",
  "Pink Capitalism"
];

const instruction = document.querySelector("#instruction");
const start = document.querySelector("#start");
const instructionBack = document.querySelector("#back")

let page = 0;

let question = document.querySelector("#question");
let q0 = document.querySelector("#q0");
let q1 = document.querySelector("#q1");
let q2 = document.querySelector("#q2");
let q3 = document.querySelector("#q3");

question.style.display = "none";
q0.style.display = "none";
q1.style.display = "none";
q2.style.display = "none";
q3.style.display = "none";

function firstPage() {
  if (page === 0) {
    question.style.display = "";
    q0.style.display = "";
    q1.style.display = "";
    q2.style.display = "";
    q3.style.display = "";
    
    instruction.style.display = "none";
    start.style.display = "none";
    instructionBack.style.display = "none"
    
    question.textContent = questions[0];
    q0.textContent = cultureAnswers[0];
    q1.textContent = cultureAnswers[1];
    q2.textContent = cultureAnswers[2];
    q3.textContent = cultureAnswers[3];

    q0.onclick = () => { localStorage.setItem("cultureChoice", cultureValues[0]); newPage(); };
    q1.onclick = () => { localStorage.setItem("cultureChoice", cultureValues[1]); newPage(); };
    q2.onclick = () => { localStorage.setItem("cultureChoice", cultureValues[2]); newPage(); };
    q3.onclick = () => { localStorage.setItem("cultureChoice", cultureValues[3]); newPage(); };
  }
}

function newPage() {
  page += 1;
  if (page >= questions.length) {
    window.location.href = "results.html";
    return;
  }
  else if (page === 1) {
    question.textContent = questions[1];
    q0.textContent = propertyAnswers[0];
    q1.textContent = propertyAnswers[1];
    q2.textContent = propertyAnswers[2];
    q3.style.display = "none";

    q0.onclick = () => { localStorage.setItem("propertyChoice", propertyValues[0]); newPage(); };
    q1.onclick = () => { localStorage.setItem("propertyChoice", propertyValues[1]); newPage(); };
    q2.onclick = () => { localStorage.setItem("propertyChoice", propertyValues[2]); newPage(); };
  }
    else if (page === 2) {
    question.textContent = questions[2];
    q0.textContent = financingAnswers[0];
    q1.textContent = financingAnswers[1];
    q2.textContent = financingAnswers[2];

    q0.onclick = () => { localStorage.setItem("financingChoice", financingValues[0]); newPage(); };
    q1.onclick = () => { localStorage.setItem("financingChoice", financingValues[1]); newPage(); };
    q2.onclick = () => { localStorage.setItem("financingChoice", financingValues[2]); newPage(); };
  }
  else if (page === 3) {
    question.textContent = questions[3];
    q0.textContent = pricingAnswers[0];
    q1.textContent = pricingAnswers[1];
    q2.textContent = pricingAnswers[2];

    q0.onclick = () => { localStorage.setItem("pricingChoice", pricingValues[0]); newPage(); };
    q1.onclick = () => { localStorage.setItem("pricingChoice", pricingValues[1]); newPage(); };
    q2.onclick = () => { localStorage.setItem("pricingChoice", pricingValues[2]); newPage(); };
  }
  else if (page === 4) {
    question.textContent = questions[4];
    q0.textContent = workplaceStructureAnswers[0];
    q1.textContent = workplaceStructureAnswers[1];
    q2.textContent = workplaceStructureAnswers[2];
    q3.textContent = workplaceStructureAnswers[3];
    q3.style.display = "";

    q0.onclick = () => { localStorage.setItem("workplaceStructureChoice", workplaceStructureValues[0]); newPage(); };
    q1.onclick = () => { localStorage.setItem("workplaceStructureChoice", workplaceStructureValues[1]); newPage(); };
    q2.onclick = () => { localStorage.setItem("workplaceStructureChoice", workplaceStructureValues[2]); newPage(); };
    q3.onclick = () => { localStorage.setItem("workplaceStructureChoice", workplaceStructureValues[3]); newPage(); };
  }
  else if (page === 5) {
    question.textContent = questions[5];
    q0.textContent = tacticAnswers[0];
    q1.textContent = tacticAnswers[1];
    q2.textContent = tacticAnswers[2];
    q3.textContent = tacticAnswers[3];

    q0.onclick = () => { localStorage.setItem("tacticChoice", tacticValues[0]); newPage(); };
    q1.onclick = () => { localStorage.setItem("tacticChoice", tacticValues[1]); newPage(); };
    q2.onclick = () => { localStorage.setItem("tacticChoice", tacticValues[2]); newPage(); };
    q3.onclick = () => { localStorage.setItem("tacticChoice", tacticValues[3]); newPage(); };
  }
  else if (page === 6) {
    question.textContent = questions[6];
    q0.textContent = communitiesAnswers[0];
    q1.textContent = communitiesAnswers[1];
    q2.textContent = communitiesAnswers[2];
    q3.textContent = communitiesAnswers[3];

    q0.onclick = () => { localStorage.setItem("communitiesChoice", communitiesValues[0]); newPage(); };
    q1.onclick = () => { localStorage.setItem("communitiesChoice", communitiesValues[1]); newPage(); };
    q2.onclick = () => { localStorage.setItem("communitiesChoice", communitiesValues[2]); newPage(); };
    q3.onclick = () => { localStorage.setItem("communitiesChoice", communitiesValues[3]); newPage(); };
  }
  else if (page === 7) {
    question.textContent = questions[7];
    q0.textContent = wageModelAnswers[0];
    q1.textContent = wageModelAnswers[1];
    q2.style.display = "none";
    q3.style.display = "none";

    q0.onclick = () => { localStorage.setItem("wageModelChoice", wageModelValues[0]); newPage(); };
    q1.onclick = () => { localStorage.setItem("wageModelChoice", wageModelValues[1]); newPage(); };
  }
  else if (page === 8) {
    question.textContent = questions[8];
    q0.textContent = focusAnswers[0];
    q1.textContent = focusAnswers[1];
    q2.textContent = focusAnswers[2];
    q3.textContent = focusAnswers[3];
    q2.style.display = "";
    q3.style.display = "";

    q0.onclick = () => { localStorage.setItem("focusChoice", focusValues[0]); newPage(); };
    q1.onclick = () => { localStorage.setItem("focusChoice", focusValues[1]); newPage(); };
    q2.onclick = () => { localStorage.setItem("focusChoice", focusValues[2]); newPage(); };
    q3.onclick = () => { localStorage.setItem("focusChoice", focusValues[3]); newPage(); };
  }
}
