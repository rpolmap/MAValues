//fetch json
async function decodeJson() {
  try {
    const content = await fetch ('/json/test.json');
    const data = await content.json();
    //indexes
    const params = new URLSearchParams(window.location.search);
    let currentIndex = parseInt(params.get("index") ?? "0", 10);
    if (Number.isNaN(currentIndex) || currentIndex < 0 || currentIndex > data.categories.length) currentIndex = 0;
    //insert questions
    const qbox = document.getElementById('qbox')
    const h2 = document.createElement('h2')
    data.categories.forEach((item, i) => { // i = current number of item
      if (i === currentIndex) {
        h2.textContent = item.text ?? "";
        qbox.replaceChildren(h2);
      }
    });
  } catch (error) {
    console.error('Error', error);
    }
  }
decodeJson()