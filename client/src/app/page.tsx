"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import axios from "axios";

interface SceneObject {
  type: "cube" | "sphere"; // 限制类型只能是 cube 或 sphere
  color: string | number; // 颜色可以是十六进制字符串（如 "#ff0000"）或数值（如 0xff0000）
  position: [number, number, number]; // 关键：position 是长度3的数值元组
}

export default function Home() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    const renderer = new THREE.WebGLRenderer();
    renderer.setSize(window.innerWidth, window.innerHeight);
    mountRef.current?.appendChild(renderer.domElement);

    const light = new THREE.PointLight(0xffffff, 1);
    light.position.set(5, 5, 5);
    scene.add(light);
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    // 请求后端生成场景
    axios
      .post("http://localhost:8000/api/generate_scene", {
        prompt: "simple room",
      })
      .then((res) => {
        const objects = res.data.objects;
        objects.forEach((obj: SceneObject) => {
          console.log("处理物体:", obj);

          let mesh;
          if (obj.type === "cube") {
            mesh = new THREE.Mesh(
              new THREE.BoxGeometry(),
              new THREE.MeshStandardMaterial({ color: obj.color })
            );
          } else if (obj.type === "sphere") {
            mesh = new THREE.Mesh(
              new THREE.SphereGeometry(0.5, 32, 32),
              new THREE.MeshStandardMaterial({ color: obj.color })
            );
          }
          if (mesh) {
            mesh.position.set(...obj.position);
            scene.add(mesh);
          }
        });
      });

    camera.position.z = 5;

    const animate = () => {
      requestAnimationFrame(animate);
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      mountRef.current?.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef}></div>;
}
