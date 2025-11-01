export class Flower {
  x: number;
  y: number;
  size: number;
  petals: number;
  color: any;
  angleOffset: number;
  width:number

  constructor(p5: any, x: number, y: number) {
    this.x = x;
    this.y = y;
    this.size = p5.random(30, 80);
    this.petals = p5.int(p5.random(5, 12));
    this.color = p5.color(p5.random(255), p5.random(255), p5.random(255));
    this.angleOffset = p5.random(p5.TWO_PI);
    this.width = p5.random(200);
  }

  update(p5: any) {
    this.angleOffset += 0.01;
  }

  display(p5: any) {
    p5.push();
    p5.translate(this.x, this.y);
    p5.noStroke();
    p5.fill(this.color);
    for (let i = 0; i < this.petals; i++) {
      const angle =
        (p5.TWO_PI / this.petals) * i + p5.sin(this.angleOffset) * 0.2;
      const px = p5.cos(angle) * this.size;
      const py = p5.sin(angle) * this.size;
      p5.ellipse(px, py, this.size / 2, this.size / 2);
    }
    p5.pop();
  }
}
