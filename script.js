function randomColor() {
  return Math.floor(Math.random() * 256);
}

function changeGradient() {
  const c1 = `rgb(${randomColor()},${randomColor()},${randomColor()})`;
  const c2 = `rgb(${randomColor()},${randomColor()},${randomColor()})`;

  document.body.style.background =
    `linear-gradient(135deg, ${c1}, ${c2})`;
}
