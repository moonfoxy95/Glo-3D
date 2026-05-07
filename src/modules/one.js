let printName = function () {
  let text = 'Das ist one.js'
  console.log(text);
  document.body.insertAdjacentHTML('beforeend', `<p>${text}</p>`);
}

export default printName;