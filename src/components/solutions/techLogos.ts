import type { StaticImageData } from "next/image";
import i_aws from "@/assets/tech/aws.svg";
import i_azure from "@/assets/tech/azure.svg";
import i_canva from "@/assets/tech/canva.svg";
import i_claude from "@/assets/tech/claude.svg";
import i_mongodb from "@/assets/tech/mongodb.svg";
import i_postman from "@/assets/tech/postman.svg";
import i_cloudflare from "@/assets/tech/cloudflare.svg";
import i_csharp from "@/assets/tech/csharp.svg";
import i_dart from "@/assets/tech/dart.svg";
import i_docker from "@/assets/tech/docker.svg";
import i_dotnet from "@/assets/tech/dotnet.svg";
import i_expo from "@/assets/tech/expo.svg";
import i_express from "@/assets/tech/express.svg";
import i_fastapi from "@/assets/tech/fastapi.svg";
import i_figma from "@/assets/tech/figma.svg";
import i_firebase from "@/assets/tech/firebase.svg";
import i_googlecloud from "@/assets/tech/googlecloud.svg";
import i_laravel from "@/assets/tech/laravel.svg";
import i_mysql from "@/assets/tech/mysql.svg";
import i_nestjs from "@/assets/tech/nestjs.svg";
import i_nextjs from "@/assets/tech/nextjs.svg";
import i_postgresql from "@/assets/tech/postgresql.svg";
import i_powerbi from "@/assets/tech/powerbi.svg";
import i_python from "@/assets/tech/python.svg";
import i_react from "@/assets/tech/react.svg";
import i_redis from "@/assets/tech/redis.svg";
import i_rust from "@/assets/tech/rust.svg";
import i_socketio from "@/assets/tech/socketio.svg";
import i_sqlite from "@/assets/tech/sqlite.svg";
import i_supabase from "@/assets/tech/supabase.svg";
import i_swift from "@/assets/tech/swift.svg";
import i_tailwind from "@/assets/tech/tailwind.svg";
import i_typescript from "@/assets/tech/typescript.svg";
import i_tauri from "@/assets/page5/tauri.svg";

/**
 * Every technology logo a Soluciones or Metodología page can show, only from
 * the site's own list (lib/tech). TechSection and TechMark draw them.
 */
export const LOGOS = {
  reactnative: i_react,
  expo: i_expo,
  swift: i_swift,
  dart: i_dart,
  typescript: i_typescript,
  tauri: i_tauri,
  rust: i_rust,
  dotnet: i_dotnet,
  csharp: i_csharp,
  python: i_python,
  firebase: i_firebase,
  supabase: i_supabase,
  sqlite: i_sqlite,
  postgresql: i_postgresql,
  socketio: i_socketio,
  figma: i_figma,
  nextjs: i_nextjs,
  react: i_react,
  tailwind: i_tailwind,
  express: i_express,
  laravel: i_laravel,
  mysql: i_mysql,
  cloudflare: i_cloudflare,
  aws: i_aws,
  googlecloud: i_googlecloud,
  azure: i_azure,
  docker: i_docker,
  nestjs: i_nestjs,
  redis: i_redis,
  powerbi: i_powerbi,
  fastapi: i_fastapi,
  canva: i_canva,
  mongodb: i_mongodb,
  postman: i_postman,
  claude: i_claude,
} satisfies Record<string, StaticImageData>;

/** The logos a page can list (each page picks its own, from lib/tech's list). */
export type TechKey = keyof typeof LOGOS;
