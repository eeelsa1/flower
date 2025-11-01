import p5 from "p5";

export const createFlowerSketch = (sketchRef, users) => {
  return (p: p5) => {
    let flowers: Cur[][] = [];
    let offsets: {
      x: number;
      y: number;
      name: string;
      id: number;
      game: number;
      love: number;
      health: number;
      work: number;
    }[] = [];

    let activeUsers = [];
    let lastUpdateTime = 0;
    const updateInterval = 10000;

    let isSwitching = false;
    let switchStartTime = 0;
    const fadeDuration = 1500; // 2秒慢慢淡出舊畫面

    const updateActiveUsers = () => {
      const count = p.floor(p.random(3, 7)); // 3~6
      const selected = p.shuffle(users).slice(0, count);
      activeUsers = selected;
      console.log("activeUsers", activeUsers);
      offsets = [];
      flowers = [];

      let positions = [];

      const centerX = p.width / 2;
      const centerY = p.height / 2;

      switch (count) {
        case 3:
          // 寬一點
          positions = [
            { x: centerX - 400, y: centerY + 100 },
            { x: centerX, y: centerY - 200 },
            { x: centerX + 400, y: centerY + 100 },
          ];
          break;
        case 4:
          // 整齊格子，間距改成 180
          const spacing4 = 550;
          positions = [
            { x: centerX - spacing4 / 2, y: centerY - spacing4 / 2 },
            { x: centerX + spacing4 / 2, y: centerY - spacing4 / 2 },
            { x: centerX - spacing4 / 2, y: centerY + spacing4 / 2 },
            { x: centerX + spacing4 / 2, y: centerY + spacing4 / 2 },
          ];
          break;
        case 5:
          // 半徑更大
          for (let i = 0; i < 5; i++) {
            const angle = (p.TWO_PI * i) / 5 - p.HALF_PI;
            const radius = 350;
            positions.push({
              x: centerX + radius * Math.cos(angle),
              y: centerY + radius * Math.sin(angle),
            });
          }
          break;
        case 6:
        default:
          // 3x2格子，完全整齊且去掉隨機
          const cols = 3;
          const rows = 2;
          const spacingX = p.width / (cols + 1);
          const spacingY = p.height / (rows + 1);
          for (let row = 0; row < rows; row++) {
            for (let col = 0; col < cols; col++) {
              if (positions.length >= count) break;
              positions.push({
                x: spacingX * (col + 1),
                y: spacingY * (row + 1),
              });
            }
          }
          break;
      }

      for (let i = 0; i < selected.length; i++) {
        const user = selected[i];
        const { x, y } = positions[i];

        p.randomSeed(user.id);

        offsets.push({
          x,
          y,
          name: user.name_c ?? "User",
          id: user.id,
          game: user.Game,
          love: user.Love,
          health: user.Health,
          work: user.Work,
        });

        const singleFlower: Cur[] = [];
        for (let j = 0; j < 10; j++) {
          singleFlower.push(new Cur(p));
        }
        flowers.push(singleFlower);
      }
    };

    p.setup = () => {
      p.createCanvas(p.windowWidth, p.windowHeight).parent(sketchRef.current);
      p.background(0);
      updateActiveUsers();
      lastUpdateTime = p.millis();
    };

    p.draw = () => {
      if (isSwitching) {
        // 逐漸覆蓋畫面，等待淡出完成
        let elapsed = p.millis() - switchStartTime;
        let alpha = p.map(elapsed, 0, fadeDuration, 0, 255);
        alpha = p.constrain(alpha, 0, 255);
        p.background(0, 0, 0, alpha);

        if (elapsed >= fadeDuration) {
          // 淡出完成，更新花朵資料，結束切換狀態
          updateActiveUsers();
          lastUpdateTime = p.millis();
          isSwitching = false;
        }
        return; // 切換時不畫舊的花朵
      } else {
        // 正常畫面，背景用透明黑色做淡化（殘影效果）
        p.background(0, 0, 0, 10);

        if (p.millis() - lastUpdateTime > updateInterval) {
          // 開始切換淡出
          isSwitching = true;
          switchStartTime = p.millis();
        }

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

          // 使用者名稱背景小花
          p.push();
          p.noStroke();
          let fillColor: [number, number, number, number] = [
            255,
            192,
            203,
            150,
          ]; // 粉紅色

          if (pos) {
            const scores = {
              Games: pos.game ?? 0,
              Health: pos.health ?? 0,
              Love: pos.love ?? 0,
              Work: pos.work ?? 0,
            };
            // 如果全部都是 0，保持預設粉紅色
            const allZero = Object.values(scores).every((value) => value === 0);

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

          // 文字
          p.fill(255);
          p.textAlign(p.CENTER, p.CENTER);
          p.textSize(20);
          p.text(pos.name, 0, 0);

          p.pop();
        });
      }
    };

    // ... Cur class unchanged ...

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
