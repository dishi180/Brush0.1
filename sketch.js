function setup() {
  createCanvas(500, 500);
  background("yellow");
}

function draw() {
  if (mouseIsPressed) {
    stroke(0); // Set stroke color to black
    line(mouseX, mouseY, pmouseX, pmouseY); 
     strokeWeight(10); 
  }
}