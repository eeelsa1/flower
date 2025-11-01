import p5 from "p5";

export const createFlowerSketch = (sketchRef, users) => {
  return (p: p5) => {
    let flowers: Cur[][] = [];
    let offsets: { x: number; y: number }[] = [];

    p.setup = () => {
      p.createCanvas(p.windowWidth, p.windowHeight).parent(sketchRef.current);
      p.background(0);

      for (let i = 0; i < users.length; i++) {
        // 想幾朵就幾朵
        const user = users[i];
        offsets.push({ x: p.random(0, p.width), y: p.random(0, p.height) });
        let singleFlower: Cur[] = [];
        for (let j = 0; j < 10; j++) {
          //花的複雜度
          singleFlower.push(new Cur(p)); // 每朵獨立生成顏色
        }
        flowers.push(singleFlower);
      }
    };

    p.draw = () => {
      p.background(0, 0, 0, 10);
      offsets.forEach((pos, index) => {
        p.push();
        p.translate(pos.x, pos.y);
        for (let i3 = 0; i3 < 6; i3++) {
          p.push();
          p.rotate((i3 * p.PI) / 3);
          let flower = flowers[index];
          for (let i = 0; i < flower.length; i++) {
            flower[i].show();
            flower[i].move();
            flower[i].display();
          }
          p.pop();
        }
        p.pop();
      });
    };

    class Cur {
      p: p5;
      dist: number;
      x: number;
      a: number = 0;
      range: number;
      c: number;
      e: number;
      xSpd: number;
      ySpd: number;
      ro: number;
      r: number;
      g: number;
      b: number;
      s: number = 1;
      y: number;

      constructor(p: p5) {
        this.p = p;
        this.dist = p.random(150, 300);
        this.x = p.random(0, this.dist);
        this.range = p.random(-20, 50);
        this.c = p.random(0.5, 15);
        this.e = p.random(0, 255);
        this.xSpd = p.random(0.1, 0.4);
        this.ySpd = p.random(0.02, 0.04);
        this.ro = p.random(0, 2 * p.PI);
        this.r = p.random(0, 255);
        this.g = p.random(0, 255);
        this.b = p.random(0, 255);
      }

      show() {
        this.p.noStroke();
        this.p.fill(this.r, this.g, 255, 100);
      }

      move() {
        this.x += this.xSpd;
        this.y = this.range * this.p.sin(this.x * this.ySpd);
        this.s += 0.002;
      }

      display() {
        this.p.push();
        this.p.rotate(this.ro);
        for (let i2 = 0; i2 < 50; i2++) {
          let xPos = this.x + i2 * this.xSpd;
          let yPos =
            this.range * this.p.sin((this.x + i2 * this.xSpd) * this.ySpd);
          if (xPos > this.dist) {
            this.x = -50 * this.xSpd;
            this.dist = this.p.random(200, 300);
            this.r = this.p.random(0, 255);
            this.g = this.p.random(0, 255);
            this.b = this.p.random(0, 255);
            this.s = 1;
          }
          let r2 =
            xPos < 0 ? 0 : this.c * this.p.sin((i2 / 50) * this.p.PI) + 1;
          this.p.circle(xPos, yPos, (r2 / 50) * i2 * this.s);
        }
        this.p.pop();
      }
    }
  };
};
