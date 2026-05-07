export let printName = function () {
  let text = 'C\'est two.js'
  console.log(text);
  document.body.insertAdjacentHTML('beforeend', `<p>${text}</p>`);
}
