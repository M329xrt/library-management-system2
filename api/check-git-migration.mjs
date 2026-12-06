import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";

const path = "api/prisma/migrations/20261114203603_add_user_password_hash/migration.sql";

const original = execFileSync("git", ["cat-file", "blob", `HEAD:${path}`]);

console.log("Original Git file size:", original.length);
console.log("Original Git SHA256:", createHash("sha256").update(original).digest("hex"));
console.log("First bytes:", original.subarray(0, 8).toString("hex").toUpperCase());
console.log("Original SQL:", JSON.stringify(original.toString("utf8")));
