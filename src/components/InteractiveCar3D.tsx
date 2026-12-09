"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import {
  BatteryCharging,
  Cpu,
  Gauge,
  Paintbrush,
  PlugZap,
  RotateCcw,
  Eye,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Hand,
  Loader2,
} from "lucide-react";
import { Language } from "@/types";

interface InteractiveCar3DProps {
  lang: Language;
}

type ZoneId = "battery" | "adas" | "suspension" | "paint" | "charging";

interface DiagnosticZone {
  id: ZoneId;
  icon: React.ComponentType<{ className?: string }>;
  title: { en: string; ar: string };
  subtitle: { en: string; ar: string };
  description: { en: string; ar: string };
  metricLabel: { en: string; ar: string };
  metricValue: string;
  ctaLabel: { en: string; ar: string };
  ctaHref: string;
  cameraPos: [number, number, number];
  beaconPos: [number, number, number];
  autoXray?: boolean;
}

const ZONES: DiagnosticZone[] = [
  {
    id: "battery",
    icon: BatteryCharging,
    title: { en: "800V CTB EV Battery Pack", ar: "بطارية الجهد العالي 800V" },
    subtitle: { en: "101 kWh Cell Balancing & SoH", ar: "موازنة الخلايا وفحص SoH" },
    description: {
      en: "Inspect cell-level voltage health, thermal cooling loops, and BMS calibration for Xiaomi EV, BYD, Mercedes EQ, and BMW iX.",
      ar: "فحص دقيق لصحة كل خلية، دائرة التبريد السائل، ومعايرة نظام BMS لسيارات شاومي الكهربائية، BYD، مرسيدس EQ و BMW iX.",
    },
    metricLabel: { en: "Cell Health Target", ar: "كفاءة البطارية" },
    metricValue: "99.2% SoH",
    ctaLabel: { en: "Book EV Battery Service", ar: "احجز صيانة البطارية" },
    ctaHref: "/book-service?service=ev-battery-maintenance",
    cameraPos: [4.1, 2.75, 4.3],
    beaconPos: [0, 0.36, 0],
    autoXray: true,
  },
  {
    id: "adas",
    icon: Cpu,
    title: { en: "Roof LiDAR, HyperOS & ADAS", ar: "الليدار والسوفت وير (ADAS)" },
    subtitle: { en: "OEM Firmware & Coding", ar: "تحديث السوفت وير والتكويد" },
    description: {
      en: "Official firmware updates, roof LiDAR & camera calibration, infotainment setup, and OEM coding for Chinese & European EVs.",
      ar: "تحديثات البرمجيات الرسمية، معايرة حساس الليدار والكاميرات، تعريب وتطوير الشاشات، والتكويد الأصلي.",
    },
    metricLabel: { en: "System Scan", ar: "فحص الأنظمة" },
    metricValue: "OEM OTA",
    ctaLabel: { en: "Book Software Update", ar: "احجز تحديث السوفت وير" },
    ctaHref: "/book-service?service=ev-software-update",
    cameraPos: [4.3, 1.85, 2.5],
    beaconPos: [0.68, 1.38, 0],
  },
  {
    id: "suspension",
    icon: Gauge,
    title: { en: "Air Suspension, Brakes & Tires", ar: "العفشة الهوائية، الفرامل والإطارات" },
    subtitle: { en: "Performance Brakes & Alignment", ar: "معايرة التعليق وضبط الزوايا" },
    description: {
      en: "Air suspension calibration, Brembo regen-brake servicing, EV-rated quiet tires, and precision 3D laser wheel alignment.",
      ar: "معايرة التعليق الهوائي، صيانة الفرامل الرياضية، إطارات معتمدة للسيارات الكهربائية، وضبط الزوايا بالليزر.",
    },
    metricLabel: { en: "Alignment Precision", ar: "دقة ضبط الزوايا" },
    metricValue: "±0.01° Laser",
    ctaLabel: { en: "Book Suspension Works", ar: "احجز أعمال العفشة" },
    ctaHref: "/book-service?service=suspension-works",
    cameraPos: [2.5, 1.1, 4.3],
    beaconPos: [1.45, 0.38, 0.96],
  },
  {
    id: "paint",
    icon: Paintbrush,
    title: { en: "Body & Paint Booth", ar: "السمكرة وفرن الدهان" },
    subtitle: { en: "Computerized Factory Finish", ar: "مطابقة ألوان بالكمبيوتر" },
    description: {
      en: "Preview authentic Xiaomi SU7 metallic finishes live on the 3D model. Factory-grade downdraft paint booth & ceramic prep.",
      ar: "جرّب ألوان دهان Xiaomi SU7 الميتاليك مباشرة على المجسم ثلاثي الأبعاد. فرن دهان بمعايير المصنع ومطابقة بالكمبيوتر.",
    },
    metricLabel: { en: "Color Match", ar: "مطابقة اللون" },
    metricValue: "100% OEM",
    ctaLabel: { en: "Book Body & Paint", ar: "احجز سمكرة ودهان" },
    ctaHref: "/book-service?service=body-and-paint-works",
    cameraPos: [-3.8, 1.75, 4.2],
    beaconPos: [0.1, 0.85, 0.95],
  },
  {
    id: "charging",
    icon: PlugZap,
    title: { en: "GB/T & 400A CCS2 Charging", ar: "الشحن المنزلي ومحول 400A السريع" },
    subtitle: { en: "Zencar 7-22kW & Olink 400A", ar: "شواحن Zencar ومحول Olink" },
    description: {
      en: "Charge your Xiaomi EV or BYD anywhere in Egypt with Zencar 7kW–11kW GB/T chargers and our Olink 400A CCS2-to-GBT DC fast adapter.",
      ar: "اشحن سيارتك الكهربائية في أي مكان بمصر مع شواحن Zencar المنزلية ومحول الشحن السريع Olink 400A CCS2-GBT.",
    },
    metricLabel: { en: "Fast Charge Adapter", ar: "محول الشحن السريع" },
    metricValue: "400A CCS2-GBT",
    ctaLabel: { en: "Shop Chargers & Adapters", ar: "تصفح الشواحن والمحولات" },
    ctaHref: "/ev-chargers",
    cameraPos: [-4.4, 1.65, 2.7],
    beaconPos: [-1.72, 0.82, 0.88],
  },
];

const PAINT_SWATCHES = [
  { id: "aqua", hex: "#0EA5E9", label: { en: "Aqua Bay Blue (SU7 Signature)", ar: "أزرق شاومي المميز (Aqua Bay)" } },
  { id: "mineral", hex: "#475569", label: { en: "Mineral Grey Metallic", ar: "رمادي ميتاليك" } },
  { id: "obsidian", hex: "#111827", label: { en: "Diamond Obsidian Black", ar: "أسود أوبسيديان" } },
  { id: "pearl", hex: "#F1F5F9", label: { en: "Pearl White", ar: "أبيض لؤلؤي" } },
  { id: "crimson", hex: "#DC2626", label: { en: "Racing Crimson", ar: "أحمر رياضي" } },
];

export default function InteractiveCar3D({ lang }: InteractiveCar3DProps) {
  const isAr = lang === "ar";
  const DirectionalArrow = isAr ? ArrowLeft : ArrowRight;

  const mountRef = useRef<HTMLDivElement>(null);
  const [activeZoneId, setActiveZoneId] = useState<ZoneId>("battery");
  const [xrayMode, setXrayMode] = useState<boolean>(false);
  const [paintHex, setPaintHex] = useState<string>(PAINT_SWATCHES[0].hex);
  const [loading, setLoading] = useState<boolean>(true);

  const stateRef = useRef({
    autoRotate: true,
    xray: false,
    paintHex: PAINT_SWATCHES[0].hex,
    desiredCamPos: null as THREE.Vector3 | null,
    beaconPos: new THREE.Vector3(0, 0.36, 0),
  });

  const activeZone = ZONES.find((z) => z.id === activeZoneId) || ZONES[0];

  const handleSelectZone = (zone: DiagnosticZone) => {
    setActiveZoneId(zone.id);
    stateRef.current.autoRotate = false;
    stateRef.current.desiredCamPos = new THREE.Vector3(...zone.cameraPos);
    stateRef.current.beaconPos.set(...zone.beaconPos);
    const shouldXray = Boolean(zone.autoXray);
    setXrayMode(shouldXray);
    stateRef.current.xray = shouldXray;
  };

  useEffect(() => {
    stateRef.current.xray = xrayMode;
  }, [xrayMode]);

  useEffect(() => {
    stateRef.current.paintHex = paintHex;
  }, [paintHex]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 480;

    // Scene, Camera & Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(4.5, 1.75, 4.6);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // High-Reflectance Studio Environment Map
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmrem.dispose();

    // Smooth OrbitControls (360° drag + zoom + inertia)
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 3.5;
    controls.maxDistance = 8.8;
    controls.minPolarAngle = 0.22;
    controls.maxPolarAngle = Math.PI / 2 - 0.04;
    controls.target.set(0, 0.62, 0);
    controls.autoRotate = true;
    controls.autoRotateSpeed = 1.1;

    const onControlStart = () => {
      stateRef.current.autoRotate = false;
      stateRef.current.desiredCamPos = null;
      controls.autoRotate = false;
    };
    controls.addEventListener("start", onControlStart);

    // Studio Showroom Accent Lighting
    const topKey = new THREE.DirectionalLight(0xffffff, 1.8);
    topKey.position.set(4, 9, 4);
    scene.add(topKey);

    const cyanRim = new THREE.PointLight(0x0ea5e9, 14, 15);
    cyanRim.position.set(-4.5, 2.8, 3.8);
    scene.add(cyanRim);

    const redRim = new THREE.PointLight(0xef4444, 8, 14);
    redRim.position.set(4.5, 2.2, -4.0);
    scene.add(redRim);

    // Sleek Showroom Turntable Pedestal + Neon Rings
    const pedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(3.25, 3.45, 0.14, 72),
      new THREE.MeshStandardMaterial({
        color: 0x0b1220,
        metalness: 0.85,
        roughness: 0.2,
      })
    );
    pedestal.position.y = -0.07;
    scene.add(pedestal);

    const outerRing = new THREE.Mesh(
      new THREE.TorusGeometry(3.18, 0.025, 16, 100),
      new THREE.MeshBasicMaterial({ color: 0x0ea5e9 })
    );
    outerRing.rotation.x = Math.PI / 2;
    outerRing.position.y = 0.01;
    scene.add(outerRing);

    const innerRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.55, 0.012, 12, 80),
      new THREE.MeshBasicMaterial({
        color: 0xef4444,
        transparent: true,
        opacity: 0.65,
      })
    );
    innerRing.rotation.x = Math.PI / 2;
    innerRing.position.y = 0.012;
    scene.add(innerRing);

    // Glowing Internal 800V CTB Battery Pack (revealed inside the real Xiaomi SU7 in X-Ray mode!)
    const batteryGroup = new THREE.Group();
    const packHousing = new THREE.Mesh(
      new THREE.BoxGeometry(2.35, 0.15, 1.28),
      new THREE.MeshStandardMaterial({
        color: 0x082f49,
        emissive: 0x0ea5e9,
        emissiveIntensity: 0.55,
        metalness: 0.7,
        roughness: 0.25,
      })
    );
    packHousing.position.set(0, 0.26, 0);
    batteryGroup.add(packHousing);

    const cellMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    for (let i = -4; i <= 4; i++) {
      const moduleMesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.2, 0.18, 1.12),
        cellMat
      );
      moduleMesh.position.set(i * 0.25, 0.28, 0);
      batteryGroup.add(moduleMesh);
    }
    const hvBusMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
    [-0.48, 0.48].forEach((z) => {
      const bar = new THREE.Mesh(
        new THREE.BoxGeometry(2.2, 0.04, 0.04),
        hvBusMat
      );
      bar.position.set(0, 0.39, z);
      batteryGroup.add(bar);
    });
    batteryGroup.visible = false;
    scene.add(batteryGroup);

    // Pulsing 3D Diagnostic Beacon
    const beaconOuter = new THREE.Mesh(
      new THREE.SphereGeometry(0.14, 24, 24),
      new THREE.MeshBasicMaterial({
        color: 0x0ea5e9,
        transparent: true,
        opacity: 0.5,
      })
    );
    const beaconCore = new THREE.Mesh(
      new THREE.SphereGeometry(0.065, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0xffffff })
    );
    const beaconGroup = new THREE.Group();
    beaconGroup.add(beaconOuter, beaconCore);
    beaconGroup.position.copy(stateRef.current.beaconPos);
    scene.add(beaconGroup);

    // Track real Xiaomi SU7 body & glass materials for live paint & X-Ray transitions
    const bodyMaterials: THREE.MeshPhysicalMaterial[] = [];
    const xrayMaterials: {
      mat: THREE.Material;
      baseOpacity: number;
      baseTransparent: boolean;
    }[] = [];

    // Load Real High-Detail Xiaomi SU7 3D Model (`public/models/xiaomi-su7.glb`)
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath("/draco/gltf/");

    const gltfLoader = new GLTFLoader();
    gltfLoader.setDRACOLoader(dracoLoader);
    gltfLoader.setMeshoptDecoder(MeshoptDecoder);

    let disposed = false;

    gltfLoader.load(
      "/models/xiaomi_su7.glb",
      (gltf) => {
        if (disposed) return;
        const model = gltf.scene;

        // Normalize size & orient cleanly along X-axis centered on pedestal
        const initialBox = new THREE.Box3().setFromObject(model);
        const initialSize = new THREE.Vector3();
        initialBox.getSize(initialSize);
        if (initialSize.z > initialSize.x) {
          model.rotation.y = Math.PI / 2;
        }
        model.updateMatrixWorld(true);

        const box = new THREE.Box3().setFromObject(model);
        const size = new THREE.Vector3();
        box.getSize(size);
        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const scale = 4.9 / maxDim;
        model.scale.setScalar(scale);
        model.updateMatrixWorld(true);

        const scaledBox = new THREE.Box3().setFromObject(model);
        const center = new THREE.Vector3();
        scaledBox.getCenter(center);
        model.position.set(-center.x, -scaledBox.min.y + 0.01, -center.z);

        // Upgrade Xiaomi SU7 exterior paint (Paint1Mtl / Car_body) & prepare X-Ray transparency hooks
        model.traverse((child) => {
          if (!(child instanceof THREE.Mesh)) return;
          const mats = Array.isArray(child.material)
            ? child.material
            : [child.material];

          const upgraded = mats.map((m) => {
            if (!m) return m;
            const matName = (m.name || "").toLowerCase();

            if (matName.includes("paint") || matName === "car_body") {
              const phys = new THREE.MeshPhysicalMaterial({
                color: new THREE.Color(stateRef.current.paintHex),
                metalness: 0.72,
                roughness: 0.16,
                clearcoat: 1.0,
                clearcoatRoughness: 0.05,
                envMapIntensity: 1.5,
                transparent: true,
                opacity: 1.0,
              });
              bodyMaterials.push(phys);
              xrayMaterials.push({
                mat: phys,
                baseOpacity: 1.0,
                baseTransparent: false,
              });
              return phys;
            }

            const cloned = m.clone();
            if ("envMapIntensity" in cloned) {
              (cloned as THREE.MeshStandardMaterial).envMapIntensity = 1.3;
            }
            xrayMaterials.push({
              mat: cloned,
              baseOpacity: cloned.opacity ?? 1,
              baseTransparent: cloned.transparent ?? false,
            });
            return cloned;
          });

          child.material = Array.isArray(child.material)
            ? upgraded
            : upgraded[0];
        });

        scene.add(model);
        setLoading(false);
      },
      undefined,
      () => {
        if (!disposed) setLoading(false);
      }
    );

    // Resize Handler
    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 480;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    // Animation Loop
    let rafId = 0;
    const clock = new THREE.Clock();
    const targetColor = new THREE.Color();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      const s = stateRef.current;

      controls.autoRotate = s.autoRotate;

      if (s.desiredCamPos) {
        camera.position.lerp(s.desiredCamPos, 0.065);
        if (camera.position.distanceTo(s.desiredCamPos) < 0.08) {
          s.desiredCamPos = null;
        }
      }

      controls.update();

      // Live Xiaomi SU7 Metallic Paint Lerp
      targetColor.set(s.paintHex);
      bodyMaterials.forEach((bm) => bm.color.lerp(targetColor, 0.08));

      // Live X-Ray Transparency for 800V Battery Pack Inspection
      xrayMaterials.forEach((entry) => {
        const desired = s.xray ? 0.16 : entry.baseOpacity;
        entry.mat.transparent = s.xray || entry.baseTransparent || entry.mat.opacity < 0.99;
        entry.mat.opacity += (desired - entry.mat.opacity) * 0.1;
        entry.mat.depthWrite = entry.mat.opacity > 0.7;
      });
      batteryGroup.visible = s.xray || (bodyMaterials[0]?.opacity ?? 1) < 0.85;

      // Pulsing 3D Hotspot Beacon
      beaconGroup.position.lerp(s.beaconPos, 0.12);
      beaconOuter.scale.setScalar(1 + Math.sin(elapsed * 4.5) * 0.28);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      controls.removeEventListener("start", onControlStart);
      controls.dispose();
      dracoLoader.dispose();
      envRT.dispose();
      renderer.dispose();
    };
  }, []);

  const ActiveIcon = activeZone.icon;

  return (
    <section
      id="interactive-3d"
      className="py-20 border-b border-[#E2E8F0] dark:border-[#1E293B]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0EA5E9]/30 bg-[#0EA5E9]/10 px-3.5 py-1 text-xs font-extrabold text-[#0EA5E9]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>
                {isAr
                  ? "مجسم Xiaomi SU7 EV ثلاثي الأبعاد حقيقي 360°"
                  : "Real 3D Xiaomi SU7 EV Diagnostic Explorer"}
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
              {isAr
                ? "استكشف Xiaomi EV ثلاثية الأبعاد واختر خدمتك"
                : "Inspect Xiaomi EV in 3D & Pinpoint Your Service"}
            </h2>
            <p className="text-sm sm:text-base text-[#475569] dark:text-[#94A3B8]">
              {isAr
                ? "دوّر سيارة Xiaomi SU7 الحقيقية 360 درجة، فعّل وضع X-Ray لرؤية بطارية الـ 800V، جرّب ألوان الدهان اللامعة، واضغط على أي جزء لحجز الصيانة فوراً."
                : "Rotate our real 3D Xiaomi SU7 360°, zoom in on LiDAR and brakes, toggle X-Ray 800V Battery view, preview factory paint colors, and jump straight to the service you need."}
            </p>
          </div>
        </div>

        {/* Main 3D Stage + Interactive Service Panel */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
          {/* 3D WebGL Viewport */}
          <div className="lg:col-span-7 relative flex flex-col overflow-hidden rounded-3xl border border-[#1E293B] bg-gradient-to-br from-[#070B14] via-[#0F172A] to-[#082F49] shadow-2xl shadow-[#0EA5E9]/15 min-h-[420px] sm:min-h-[500px]">
            {/* Top Overlay Controls */}
            <div className="absolute top-4 inset-x-4 z-10 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
              <div className="inline-flex items-center gap-2 rounded-full bg-black/65 backdrop-blur-md border border-white/15 px-3.5 py-1.5 text-[11px] font-bold text-slate-100 pointer-events-auto">
                <Hand className="h-3.5 w-3.5 text-[#38BDF8]" />
                <span>
                  {isAr
                    ? "Xiaomi SU7 EV · اسحب للتدوير 360°"
                    : "Xiaomi SU7 EV · Drag 360° & Zoom"}
                </span>
              </div>

              <div className="flex items-center gap-2 pointer-events-auto">
                <button
                  type="button"
                  onClick={() => setXrayMode((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-extrabold backdrop-blur-md transition-all cursor-pointer ${
                    xrayMode
                      ? "bg-[#0EA5E9] text-white shadow-lg shadow-[#0EA5E9]/35"
                      : "bg-black/65 border border-white/15 text-slate-200 hover:border-[#0EA5E9]"
                  }`}
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>{isAr ? "وضع البطارية X-Ray" : "X-Ray Battery"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    stateRef.current.autoRotate = true;
                    stateRef.current.desiredCamPos = new THREE.Vector3(
                      4.5,
                      1.75,
                      4.6
                    );
                    setXrayMode(false);
                  }}
                  title={isAr ? "إعادة ضبط العرض" : "Reset 3D View"}
                  className="flex h-8 w-8 items-center justify-center rounded-xl bg-black/65 border border-white/15 text-slate-200 hover:border-[#0EA5E9] hover:text-[#38BDF8] cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Loading Overlay */}
            {loading && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#070B14]/80 backdrop-blur-sm">
                <Loader2 className="h-8 w-8 animate-spin text-[#0EA5E9]" />
                <span className="text-xs font-bold text-slate-300">
                  {isAr
                    ? "جاري تحميل مجسم Xiaomi SU7 ثلاثي الأبعاد..."
                    : "Loading Real 3D Xiaomi SU7 Model..."}
                </span>
              </div>
            )}

            {/* Three.js Canvas Mount */}
            <div
              ref={mountRef}
              className="w-full flex-1 cursor-grab active:cursor-grabbing touch-none"
            />

            {/* Bottom Metallic Paint Swatch Bar */}
            <div className="absolute bottom-4 inset-x-4 z-10 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-black/65 backdrop-blur-md border border-white/15 px-4 py-2.5">
              <span className="text-[11px] font-bold text-slate-200">
                {isAr
                  ? "معاينة ألوان Xiaomi SU7:"
                  : "Xiaomi SU7 Metallic Paint:"}
              </span>
              <div className="flex items-center gap-2">
                {PAINT_SWATCHES.map((swatch) => (
                  <button
                    key={swatch.id}
                    type="button"
                    onClick={() => setPaintHex(swatch.hex)}
                    title={swatch.label[lang]}
                    className={`h-6 w-6 rounded-full border-2 transition-transform cursor-pointer ${
                      paintHex === swatch.hex
                        ? "border-[#0EA5E9] scale-115 shadow-md shadow-[#0EA5E9]/50"
                        : "border-white/35 hover:scale-105"
                    }`}
                    style={{ backgroundColor: swatch.hex }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Functional Zone Selector + Service Action Card */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
              {ZONES.map((zone) => {
                const Icon = zone.icon;
                const isActive = zone.id === activeZoneId;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => handleSelectZone(zone)}
                    className={`flex items-center justify-between gap-3 rounded-2xl border p-3.5 text-start transition-all cursor-pointer ${
                      isActive
                        ? "border-[#0EA5E9] bg-[#0EA5E9]/12 shadow-md shadow-[#0EA5E9]/15"
                        : "border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] hover:border-[#0EA5E9]/50"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                          isActive
                            ? "bg-[#0EA5E9] text-white"
                            : "bg-slate-100 dark:bg-[#1E293B] text-[#0EA5E9]"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-sm font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
                          {zone.title[lang]}
                        </div>
                        <div className="text-[11px] font-semibold text-[#64748B] dark:text-[#94A3B8]">
                          {zone.subtitle[lang]}
                        </div>
                      </div>
                    </div>

                    <span
                      dir="ltr"
                      className="rounded-lg bg-slate-100 dark:bg-[#0B0F19] px-2.5 py-1 font-mono text-[10px] font-extrabold text-[#0EA5E9] whitespace-nowrap"
                    >
                      {zone.metricValue}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Zone Detail & Direct Service CTA */}
            <div className="rounded-2xl border border-[#0EA5E9]/40 bg-white dark:bg-[#131A2A] p-5 shadow-lg space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-[#0EA5E9]">
                  <ActiveIcon className="h-5 w-5" />
                  <span className="text-sm font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
                    {activeZone.title[lang]}
                  </span>
                </div>
                <span className="text-[11px] font-bold text-emerald-500">
                  {activeZone.metricLabel[lang]}
                </span>
              </div>

              <p className="text-xs sm:text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                {activeZone.description[lang]}
              </p>

              <Link
                href={activeZone.ctaHref}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#EF4444] hover:bg-[#DC2626] px-5 py-3 text-xs sm:text-sm font-extrabold text-white shadow-lg shadow-[#EF4444]/25 transition-all"
              >
                <span>{activeZone.ctaLabel[lang]}</span>
                <DirectionalArrow className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
