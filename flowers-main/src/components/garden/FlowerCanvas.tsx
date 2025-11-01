"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import { Flower } from "../../lib/flower";

const Sketch = dynamic(() => import("react-p5").then(mod => mod.default), { ssr: false });

export default function FlowerCanvas({ data }: { data: any[] }) {
  const flowersRef = useRef<Flower[]>([]);
  const prevCountRef = useRef<number>(0);

  const setup = (p5: any, canvasParentRef: any) => {
    p5.createCanvas(800, 600).parent(canvasParentRef);
  };

  const draw = (p5: any) => {
    p5.background(230, 240, 255);
    flowersRef.current.forEach(f => {
      f.update(p5);
      f.display(p5);
    });
  };

  useEffect(() => {
    const diff = data.length - prevCountRef.current;
    if (diff > 0) {
      for (let i = 0; i < diff; i++) {
        const newFlower = new Flower(window as any, Math.random() * 800, Math.random() * 600);
        flowersRef.current.push(newFlower);
      }
      prevCountRef.current = data.length;
    }
  }, [data]);

  return <Sketch setup={setup} draw={draw} />;
}