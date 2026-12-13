// fetch json
async function decodeJson() {
  try {
    const content = await fetch ('/json/test.json');
    const final = await content.json();
    // insert questions in qbox
    const qbox = document.getElementById('question')
    final.categories.forEach(item => {  //item = everything inside categories
      const h2 = document.createElement(h2)
      h2.textContent = item.text
      qbox.appendChild(h2)
    });
  } catch (error) {
    console.error('Error', error);
    }
  }
decodeJson();