import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding snacking DB...");

  // 관리자 (bongjun)
  await prisma.user.upsert({
    where: { email: "bongjun@wowpia.kr" },
    update: {},
    create: {
      email: "bongjun@wowpia.kr",
      passwordHash: await bcrypt.hash("changeme-on-first-login", 10),
      name: "봉준",
      role: "BONGJUN",
    },
  });

  // 사장님 placeholder
  await prisma.user.upsert({
    where: { email: "owner@snacking.wowpia.kr" },
    update: {},
    create: {
      email: "owner@snacking.wowpia.kr",
      passwordHash: await bcrypt.hash("changeme-on-first-login", 10),
      name: "간식왕 사장님",
      role: "OWNER",
    },
  });

  // Brand settings
  const settings = [
    { key: "brand.name", value: "간식왕" },
    { key: "brand.phoneOfficial", value: "010-2051-8444" },
    { key: "brand.blog", value: "https://blog.naver.com/lanzi758" },
    { key: "brand.region.home", value: "경남" },
    { key: "quote.avgResponseHours", value: 6 },
  ];
  for (const s of settings) {
    await prisma.setting.upsert({
      where: { key: s.key },
      update: { valueJson: JSON.stringify(s.value) },
      create: { key: s.key, valueJson: JSON.stringify(s.value) },
    });
  }

  console.log("✅ Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
