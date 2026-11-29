import type { StaticImageData } from "next/image";
import i_aws from "@/assets/tech/aws.svg";
import i_azure from "@/assets/tech/azure.svg";
import i_bootstrap from "@/assets/tech/bootstrap.svg";
import i_canva from "@/assets/tech/canva.svg";
import i_claude from "@/assets/tech/claude.svg";
import i_cloudflare from "@/assets/tech/cloudflare.svg";
import i_csharp from "@/assets/tech/csharp.svg";
import i_dart from "@/assets/tech/dart.svg";
import i_django from "@/assets/tech/django.svg";
import i_docker from "@/assets/tech/docker.svg";
import i_dotnet from "@/assets/tech/dotnet.svg";
import i_expo from "@/assets/tech/expo.svg";
import i_express from "@/assets/tech/express.svg";
import i_fastapi from "@/assets/tech/fastapi.svg";
import i_figma from "@/assets/tech/figma.svg";
import i_firebase from "@/assets/tech/firebase.svg";
import i_googlecloud from "@/assets/tech/googlecloud.svg";
import i_java from "@/assets/tech/java.svg";
import i_javascript from "@/assets/tech/javascript.svg";
import i_keras from "@/assets/tech/keras.svg";
import i_laravel from "@/assets/tech/laravel.svg";
import i_mcp from "@/assets/tech/mcp.svg";
import i_mongodb from "@/assets/tech/mongodb.svg";
import i_mysql from "@/assets/tech/mysql.svg";
import i_neon from "@/assets/tech/neon.svg";
import i_nestjs from "@/assets/tech/nestjs.svg";
import i_nextjs from "@/assets/tech/nextjs.svg";
import i_numpy from "@/assets/tech/numpy.svg";
import i_opencv from "@/assets/tech/opencv.svg";
import i_pandas from "@/assets/tech/pandas.svg";
import i_php from "@/assets/tech/php.svg";
import i_postgresql from "@/assets/tech/postgresql.svg";
import i_postman from "@/assets/tech/postman.svg";
import i_powerbi from "@/assets/tech/powerbi.svg";
import i_python from "@/assets/tech/python.svg";
import i_pytorch from "@/assets/tech/pytorch.svg";
import i_react from "@/assets/tech/react.svg";
import i_redis from "@/assets/tech/redis.svg";
import i_rust from "@/assets/tech/rust.svg";
import i_socketio from "@/assets/tech/socketio.svg";
import i_spring from "@/assets/tech/spring.svg";
import i_sqlite from "@/assets/tech/sqlite.svg";
import i_sqlserver from "@/assets/tech/sqlserver.svg";
import i_supabase from "@/assets/tech/supabase.svg";
import i_swift from "@/assets/tech/swift.svg";
import i_tailwind from "@/assets/tech/tailwind.svg";
import i_tensorflow from "@/assets/tech/tensorflow.svg";
import i_typescript from "@/assets/tech/typescript.svg";
import i_vite from "@/assets/tech/vite.svg";
import i_websockets from "@/assets/tech/websockets.svg";

/**
 * Home page 4: the technologies Staffly works with (Ian's list, 2026-11-21).
 * Single source of truth for the logo marquee and the areas under it.
 *
 * Logos: official SVGs from Devicon (MIT) and Simple Icons (CC0), downloaded
 * once into src/assets/tech/. Power BI and WebSockets have no official icon
 * in either set and are drawn by hand. React Native reuses React's logo.
 */
export type TechArea =
  | "Lenguajes"
  | "Frontend"
  | "Backend y APIs"
  | "Móvil"
  | "Bases de datos"
  | "IA y datos"
  | "Nube y herramientas"
  | "Diseño";

export type Tech = { key: string; name: string; icon: StaticImageData; area: TechArea };

/**
 * The list in three groups of 17, mixed on purpose so no stretch of it reads
 * as one category. The marquee deals it into its 4 rows with techRows(4).
 */
export const TECH_ROWS: readonly (readonly Tech[])[] = [
  [
    { key: "react", name: "React", icon: i_react, area: "Frontend" },
    { key: "python", name: "Python", icon: i_python, area: "Lenguajes" },
    { key: "postgresql", name: "PostgreSQL", icon: i_postgresql, area: "Bases de datos" },
    { key: "nextjs", name: "Next.js", icon: i_nextjs, area: "Frontend" },
    { key: "docker", name: "Docker", icon: i_docker, area: "Nube y herramientas" },
    { key: "typescript", name: "TypeScript", icon: i_typescript, area: "Lenguajes" },
    { key: "claude", name: "Claude", icon: i_claude, area: "IA y datos" },
    { key: "mongodb", name: "MongoDB", icon: i_mongodb, area: "Bases de datos" },
    { key: "tailwind", name: "Tailwind CSS", icon: i_tailwind, area: "Frontend" },
    { key: "aws", name: "AWS", icon: i_aws, area: "Nube y herramientas" },
    { key: "nestjs", name: "NestJS", icon: i_nestjs, area: "Backend y APIs" },
    { key: "tensorflow", name: "TensorFlow", icon: i_tensorflow, area: "IA y datos" },
    { key: "figma", name: "Figma", icon: i_figma, area: "Diseño" },
    { key: "java", name: "Java", icon: i_java, area: "Lenguajes" },
    { key: "redis", name: "Redis", icon: i_redis, area: "Bases de datos" },
    { key: "expo", name: "Expo", icon: i_expo, area: "Móvil" },
    { key: "powerbi", name: "Power BI", icon: i_powerbi, area: "IA y datos" },
  ],
  [
    { key: "javascript", name: "JavaScript", icon: i_javascript, area: "Lenguajes" },
    { key: "fastapi", name: "FastAPI", icon: i_fastapi, area: "Backend y APIs" },
    { key: "mysql", name: "MySQL", icon: i_mysql, area: "Bases de datos" },
    { key: "vite", name: "Vite", icon: i_vite, area: "Frontend" },
    { key: "googlecloud", name: "Google Cloud", icon: i_googlecloud, area: "Nube y herramientas" },
    { key: "csharp", name: "C#", icon: i_csharp, area: "Lenguajes" },
    { key: "dotnet", name: ".NET", icon: i_dotnet, area: "Backend y APIs" },
    { key: "pytorch", name: "PyTorch", icon: i_pytorch, area: "IA y datos" },
    { key: "supabase", name: "Supabase", icon: i_supabase, area: "Bases de datos" },
    { key: "swift", name: "Swift", icon: i_swift, area: "Lenguajes" },
    { key: "express", name: "Express.js", icon: i_express, area: "Backend y APIs" },
    { key: "mcp", name: "MCP", icon: i_mcp, area: "IA y datos" },
    { key: "bootstrap", name: "Bootstrap", icon: i_bootstrap, area: "Frontend" },
    { key: "azure", name: "Microsoft Azure", icon: i_azure, area: "Nube y herramientas" },
    { key: "pandas", name: "Pandas", icon: i_pandas, area: "IA y datos" },
    { key: "socketio", name: "Socket.IO", icon: i_socketio, area: "Backend y APIs" },
    { key: "canva", name: "Canva", icon: i_canva, area: "Diseño" },
  ],
  [
    { key: "reactnative", name: "React Native", icon: i_react, area: "Móvil" },
    { key: "django", name: "Django", icon: i_django, area: "Backend y APIs" },
    { key: "sqlserver", name: "SQL Server", icon: i_sqlserver, area: "Bases de datos" },
    { key: "rust", name: "Rust", icon: i_rust, area: "Lenguajes" },
    { key: "spring", name: "Spring", icon: i_spring, area: "Backend y APIs" },
    { key: "firebase", name: "Firebase", icon: i_firebase, area: "Bases de datos" },
    { key: "dart", name: "Dart", icon: i_dart, area: "Lenguajes" },
    { key: "laravel", name: "Laravel", icon: i_laravel, area: "Backend y APIs" },
    { key: "keras", name: "Keras", icon: i_keras, area: "IA y datos" },
    { key: "sqlite", name: "SQLite", icon: i_sqlite, area: "Bases de datos" },
    { key: "php", name: "PHP", icon: i_php, area: "Lenguajes" },
    { key: "cloudflare", name: "Cloudflare", icon: i_cloudflare, area: "Nube y herramientas" },
    { key: "numpy", name: "NumPy", icon: i_numpy, area: "IA y datos" },
    { key: "neon", name: "Neon", icon: i_neon, area: "Bases de datos" },
    { key: "websockets", name: "WebSockets", icon: i_websockets, area: "Backend y APIs" },
    { key: "opencv", name: "OpenCV", icon: i_opencv, area: "IA y datos" },
    { key: "postman", name: "Postman", icon: i_postman, area: "Nube y herramientas" },
  ],
];

export const TECH: readonly Tech[] = TECH_ROWS.flat();

/**
 * The same technologies dealt round-robin into `n` rows (the marquee uses 4
 * on every screen), so each row stays a mix of areas.
 */
export function techRows(n: number): Tech[][] {
  const rows: Tech[][] = Array.from({ length: n }, () => []);
  TECH.forEach((t, i) => rows[i % n].push(t));
  return rows;
}

/** Order of the area chips. */
export const TECH_AREAS: readonly TechArea[] = [
  "Lenguajes",
  "Frontend",
  "Backend y APIs",
  "Bases de datos",
  "IA y datos",
  "Móvil",
  "Nube y herramientas",
  "Diseño",
];
