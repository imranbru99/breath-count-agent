import bcrypt from "bcryptjs";
import { JOB_TYPE } from "../src/lib/constants";
import { dayKey } from "../src/lib/dates";
import { prisma } from "../src/lib/db";
import { PERMISSIONS, STAFF_EXCLUDED, USER_PERMISSIONS } from "../src/lib/permissions";

const posts = [
  {
    slug: "second-in-the-middle",
    title: "A second in the middle of the ring",
    excerpt: "Count Four draws white rings on air blue and keeps one numeral large enough to read across a room.",
    authorName: "Mara Ellison",
    publishedAt: new Date("2026-11-02T15:00:00.000Z"),
    content: `The Count Four desk is built around one mark: white rings on an air blue field, and a numeral in the middle. That numeral is the second you are on. It is not a total of rounds, and it is not a score.

Start a count and the number moves from 1 through the saved inhale. When that count finishes, it starts again at 1 for the exhale. Pause leaves the numeral where it stopped. The outer rings stay put so your eye can find the middle without searching the page.

## The same card in both themes

Dark and light change the page around the card. The card itself stays air blue, and the rings stay white, so the second keeps its contrast. The numeral is real text. A screen reader can announce the phase and the second along with it.`,
  },
  {
    slug: "two-integers-from-two-to-eight",
    title: "Two integers, from 2 to 8",
    excerpt: "A saved pair stores an inhale and an exhale. Both have to be whole numbers inside a short range.",
    authorName: "Owen Hale",
    publishedAt: new Date("2026-11-09T15:00:00.000Z"),
    content: `A pair on Count Four is a name plus two seconds. Inhale is one integer. Exhale is the other. The desk accepts 2, 3, 4, 5, 6, 7, and 8. It rejects 1, 9, decimals, blank fields, and any other value, including a value typed past the form.

The sample desk opens with inhale 4 and exhale 4. A second pair, inhale 2 and exhale 6, can sit beside it. Saving the second pair does not mark a round. Rounds stay at zero until a person marks one done.

## Pause is not a deletion

An inactive pair stays in the list with its seconds intact. Your own desk will not offer it for a new mark until you turn it back on. Removing a pair also removes the marks and filings that belonged to it, and the form asks you to confirm that first.`,
  },
  {
    slug: "one-inhale-plus-one-exhale",
    title: "A round is one inhale plus one exhale",
    excerpt: "The ring can walk the second. The record is the mark you add when both counts are finished.",
    authorName: "Jules Marin",
    publishedAt: new Date("2026-11-16T15:00:00.000Z"),
    content: `Count Four treats a round as one inhale plus one exhale, using the seconds saved on the pair you picked. There is no hold step between them, and none after the exhale. When the exhale numeral reaches the saved exhale, both counts are finished.

You mark the round done. The mark stores the pair, the date, and an optional note. Three marks on the 4 and 4 pair for today are three rounds. The 2 and 6 pair can remain at zero on the same day.

## The mark is yours

The animation does not write the row for you. If you finish both counts, press Mark round done. If a mark was a mistake, remove it. Removing a mark asks ROUND_DONE to look at that day again so the filed count can follow the marks that remain.`,
  },
  {
    slug: "how-round-done-files-a-day",
    title: "How ROUND_DONE files a day",
    excerpt: "The job reads the marks for a date and writes the number. roundEnabled can leave that number unchanged.",
    authorName: "Mara Ellison",
    publishedAt: new Date("2026-11-23T15:00:00.000Z"),
    content: `ROUND_DONE is the only job type on this install. Give it a person and a date. It counts the rounds that person marked done that day, pair by pair, and writes the number.

If a pair has marks, the filing stores that count. If a pair has zero rounds and no earlier filing, the job names it in the result and does not add a row. The sample day files 3 for inhale 4 and exhale 4, and leaves inhale 2 and exhale 6 at 0 rounds.

## The flag

roundEnabled sits in settings. While it is on, the queue can file. While it is off, the job finishes with a skip sentence and leaves every filed count as it was. Marks you already saved stay readable either way.

npm run jobs and the admin button Run due jobs call the same processor. There is no second queue.`,
  },
  {
    slug: "who-can-change-a-role",
    title: "Who can change a role",
    excerpt: "Admin, staff, and user share one install. Two actions stay with the admin even if a form is posted by hand.",
    authorName: "Owen Hale",
    publishedAt: new Date("2026-11-30T15:00:00.000Z"),
    content: `Count Four has three roles. A public registration becomes USER and can save pairs, mark rounds, and download a personal CSV of date and round count. Staff can review every pair, correct a mark, edit the journal, and run the queue.

Staff cannot edit roles. Staff cannot delete users. The buttons for those actions are hidden, and the server actions refuse them as well. The role editor will not place users.delete or roles.write on any role except ADMIN.

## A filed count is not a seat

Changing a role does not change the seconds on a pair. Deleting a user removes that person pairs, marks, and filings. The last active admin cannot be removed, and you cannot delete the account you are signed in with.`,
  },
];

async function main() {
  await prisma.job.deleteMany();
  await prisma.roundFiling.deleteMany();
  await prisma.roundMark.deleteMany();
  await prisma.countPair.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.auditLog.deleteMany();
  await prisma.contactMessage.deleteMany();
  await prisma.blogPost.deleteMany();
  await prisma.testimonial.deleteMany();
  await prisma.pricingPlan.deleteMany();
  await prisma.mediaAsset.deleteMany();
  await prisma.setting.deleteMany();
  await prisma.user.deleteMany();
  await prisma.rolePermission.deleteMany();
  await prisma.permission.deleteMany();
  await prisma.role.deleteMany();

  await prisma.permission.createMany({
    data: PERMISSIONS.map((permission) => ({
      key: permission.key,
      name: permission.name,
      description: permission.description,
    })),
  });
  const permissions = await prisma.permission.findMany();
  const byKey = new Map(permissions.map((permission) => [permission.key, permission.id]));

  const adminRole = await prisma.role.create({
    data: {
      name: "ADMIN",
      description: "Full desk. Admins edit roles, delete users, and run ROUND_DONE.",
    },
  });
  const staffRole = await prisma.role.create({
    data: {
      name: "STAFF",
      description: "Staff review pairs, correct marks, and run the queue. Staff cannot edit roles or delete users.",
    },
  });
  const userRole = await prisma.role.create({
    data: {
      name: "USER",
      description: "A personal desk for saved pairs, round marks, and a CSV of date and round count.",
    },
  });

  const grant = async (roleId: string, keys: readonly string[]) => {
    await prisma.rolePermission.createMany({
      data: keys.map((key) => ({ roleId, permissionId: byKey.get(key)! })),
    });
  };
  await grant(adminRole.id, PERMISSIONS.map((permission) => permission.key));
  await grant(
    staffRole.id,
    PERMISSIONS.map((permission) => permission.key).filter((key) => !STAFF_EXCLUDED.includes(key)),
  );
  await grant(userRole.id, USER_PERMISSIONS);

  const [adminHash, staffHash, userHash] = await Promise.all([
    bcrypt.hash("Admin12345!", 10),
    bcrypt.hash("Staff12345!", 10),
    bcrypt.hash("User12345!", 10),
  ]);

  const admin = await prisma.user.create({
    data: {
      name: "Mara Ellison",
      email: "admin@countfour.test",
      passwordHash: adminHash,
      phone: "555-0144",
      address: "18 Air Lane, Harbor",
      countNote: "Admin desk for the install.",
      roleId: adminRole.id,
    },
  });
  const staff = await prisma.user.create({
    data: {
      name: "Owen Hale",
      email: "staff@countfour.test",
      passwordHash: staffHash,
      phone: "555-0162",
      address: "7 Ring Street, Floor",
      countNote: "Staff can run the queue. Staff cannot edit roles or delete users.",
      roleId: staffRole.id,
    },
  });
  const person = await prisma.user.create({
    data: {
      name: "Jules Marin",
      email: "user@countfour.test",
      passwordHash: userHash,
      phone: "555-0104",
      address: "4 Second Court, Desk",
      countNote: "Even four is the pair with rounds today.",
      roleId: userRole.id,
    },
  });

  const today = dayKey();
  const even = await prisma.countPair.create({
    data: {
      userId: person.id,
      name: "Even four",
      inhale: 4,
      exhale: 4,
      note: "Seed pair. Inhale 4 and exhale 4.",
    },
  });
  await prisma.countPair.create({
    data: {
      userId: person.id,
      name: "Two and six",
      inhale: 2,
      exhale: 6,
      note: "Second saved pair. No rounds marked.",
    },
  });

  await prisma.roundMark.createMany({
    data: [
      { userId: person.id, pairId: even.id, markedOn: today, note: "First mark" },
      { userId: person.id, pairId: even.id, markedOn: today, note: "Second mark" },
      { userId: person.id, pairId: even.id, markedOn: today, note: "Third mark" },
    ],
  });
  await prisma.roundFiling.create({
    data: { userId: person.id, pairId: even.id, day: today, count: 3 },
  });

  const result = `Filed count 3 for inhale 4 and exhale 4 on ${today}. Inhale 2 and exhale 6 has 0 rounds on ${today}.`;
  await prisma.job.create({
    data: {
      type: JOB_TYPE,
      payload: JSON.stringify({ userId: person.id, day: today }),
      status: "completed",
      attempts: 1,
      result,
      createdById: admin.id,
    },
  });
  await prisma.job.create({
    data: {
      type: JOB_TYPE,
      payload: JSON.stringify({ userId: person.id, day: today }),
      status: "pending",
      runAt: new Date(),
      createdById: staff.id,
    },
  });

  await prisma.notification.create({
    data: {
      userId: person.id,
      title: "Filed count 3",
      body: `Even four on ${today} is filed at 3.`,
    },
  });
  await prisma.auditLog.create({
    data: {
      actorId: admin.id,
      action: "seed",
      entity: "RoundFiling",
      entityId: even.id,
      detail: result,
    },
  });

  await prisma.setting.createMany({
    data: [
      { key: "companyName", value: "Count Four" },
      { key: "supportEmail", value: "desk@countfour.test" },
      { key: "roundEnabled", value: "true" },
    ],
  });

  await prisma.blogPost.createMany({
    data: posts.map((post) => ({ ...post, published: true })),
  });

  await prisma.testimonial.createMany({
    data: [
      {
        name: "Jules Marin",
        role: "Desk",
        quote: "I keep two pairs on the desk and mark a round when both counts finish.",
        sortOrder: 1,
      },
      {
        name: "Owen Hale",
        role: "Floor",
        quote: "The filed count is a number I can export with the date.",
        sortOrder: 2,
      },
      {
        name: "Mara Ellison",
        role: "Admin",
        quote: "White rings and one large numeral are the whole screen I need.",
        sortOrder: 3,
      },
    ],
  });

  await prisma.pricingPlan.createMany({
    data: [
      {
        name: "Personal",
        price: "$0",
        period: "per month",
        description: "One desk for the seconds you set.",
        features: "Saved pairs from 2 to 8\nRound marks\nYour own date and round count CSV",
        sortOrder: 1,
      },
      {
        name: "Floor",
        price: "$18",
        period: "per month",
        description: "A staff seat for review and the queue.",
        features: "Read every pair\nCorrect a mark\nRun ROUND_DONE\nCannot edit roles or delete users",
        highlighted: true,
        sortOrder: 2,
      },
      {
        name: "House",
        price: "$42",
        period: "per month",
        description: "An admin seat for roles, people, and the flag.",
        features: "Edit roles\nDelete users\nroundEnabled\nJournal and audit",
        sortOrder: 3,
      },
    ],
  });

  await prisma.mediaAsset.create({
    data: {
      name: "Air ring",
      path: "/mark/ring.svg",
      mime: "image/svg+xml",
      note: "White rings and the numeral 4 on air blue.",
    },
  });

  await prisma.contactMessage.create({
    data: {
      name: "Lina Cho",
      email: "lina@example.com",
      subject: "A second pair with no rounds",
      message: "Can I save inhale 2 and exhale 6 beside inhale 4 and exhale 4, and leave the second pair with no rounds marked?",
      userId: null,
    },
  });

  console.log(`Seeded Count Four for ${today}. Even four filed count 3. Two and six has 0 rounds. roundEnabled is on.`);
}

main()
  .catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
