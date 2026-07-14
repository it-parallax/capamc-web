import "server-only";
import fs from "node:fs";
import path from "node:path";

/** 判断 public/ 下是否存在该资源（构建期检查，用于优雅降级）。 */
export function publicImageExists(src?: string): boolean {
  if (!src || !src.startsWith("/")) return false;
  return fs.existsSync(path.join(process.cwd(), "public", src));
}
