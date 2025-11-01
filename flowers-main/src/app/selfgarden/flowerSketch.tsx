import p5 from "p5";

export const createFlowerSketch = (sketchRef, users) => {
  return (p: p5) => {
    let flowers: Cur[] = [];
    let offset: {
      x: number;
      y: number;
      name: string;
      id: number;
      game: number;
      love: number;
      health: number;
      work: number;
    } | null = null;

    let lastUpdateTime = 0;
    const updateInterval = 10000;

    const updateActiveUser = () => {
      const latestUser = users[users.length - 1];
      if (!latestUser) return;

      const centerX = p.width / 2;
      const centerY = p.height / 2;

      p.randomSeed(latestUser.id);

      offset = {
        x: centerX,
        y: centerY,
        name: latestUser.name_c ?? "User",
        id: latestUser.id,
        game: latestUser.Game ?? 0,
        love: latestUser.Love ?? 0,
        health: latestUser.Health ?? 0,
        work: latestUser.Work ?? 0,
      };

      flowers = [];
      for (let j = 0; j < 10; j++) {
        flowers.push(new Cur(p));
      }
    };

    p.setup = () => {
      p.createCanvas(p.windowWidth, p.windowHeight).parent(sketchRef.current);
      p.background(0);
      updateActiveUser();
      lastUpdateTime = p.millis();
    };

    p.draw = () => {
      p.background(0, 0, 0, 10);

      if (p.millis() - lastUpdateTime > updateInterval) {
        updateActiveUser();
        lastUpdateTime = p.millis();
      }

      if (offset) {
        p.push();
        p.translate(offset.x, offset.y);

        // 繪製花朵旋轉圖樣
        for (let i3 = 0; i3 < 6; i3++) {
          p.push();
          p.rotate((i3 * p.PI) / 3);
          for (let i = 0; i < flowers.length; i++) {
            flowers[i].show();
            flowers[i].move();
            flowers[i].display();
          }
          p.pop();
        }

        // 使用者名稱背景小花
        p.push();
        p.noStroke();
        let fillColor: [number, number, number, number] = [255, 192, 203, 150]; // 預設粉紅色

        const scores = {
          Games: offset.game ?? 0,
          Health: offset.health ?? 0,
          Love: offset.love ?? 0,
          Work: offset.work ?? 0,
        };
        const allZero = Object.values(scores).every((v) => v === 0);

        if (!allZero) {
          const maxKey = Object.keys(scores).reduce((a, b) =>
            scores[a] > scores[b] ? a : b
          );
          switch (maxKey) {
            case "Games":
              fillColor = [255, 255, 0, 150]; // 黃色
              break;
            case "Health":
              fillColor = [0, 255, 0, 150]; // 綠色
              break;
            case "Love":
              fillColor = [255, 0, 0, 150]; // 紅色
              break;
            case "Work":
              fillColor = [0, 0, 255, 150]; // 藍色
              break;
          }
        }

        p.fill(...fillColor);
        const petalRadius = 15;
        const petalCount = 5;
        for (let i = 0; i < petalCount; i++) {
          const angle = (p.TWO_PI * i) / petalCount;
          const px = petalRadius * Math.cos(angle);
          const py = petalRadius * Math.sin(angle);
          p.ellipse(px, py, 20, 20);
        }
        p.pop();

        // 顯示使用者名稱
        p.fill(255);
        p.textAlign(p.CENTER, p.CENTER);
        p.textSize(20);
        p.text(offset.name, 0, 0);

        p.pop();
      }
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
        this.dist = p.random(100, 600);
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
