// Interpolate the contours of a folded surface.
const drawing = document.querySelector('.drawing g');
for (let i = 0; i <= 62; i++) {
  const t = i / 62;
  const bend = Math.sin(t * Math.PI);
  const line = document.createElementNS(drawing.namespaceURI, 'path');
  line.setAttribute('d', `M${28+126*t} ${254+92*t-32*bend}
    C${164+80*t} ${266-334*t} ${95+153*t} ${26+429*t} ${277+95*t} ${168+141*t}
    S${418+73*t} ${-53+476*t} ${607-52*t} ${84+138*t+60*bend}`);
  drawing.append(line);
}
