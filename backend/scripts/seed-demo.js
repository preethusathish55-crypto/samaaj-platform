import mongoose from "mongoose";
import { connectDatabase } from "../src/config/db.js";
import { Scholarship } from "../src/models/Scholarship.js";

async function main() {
  await connectDatabase();
  const count = await Scholarship.countDocuments();
  if (count > 0) {
    console.log("Scholarships already exist. Skipping seed.");
    await mongoose.disconnect();
    return;
  }

  await Scholarship.insertMany([
    {
      title: "Community Excellence Scholarship",
      description: "Merit support for students with strong academic results and community participation.",
      amount: "₹1,00,000",
      eligibility: "75%+ academic score and a statement of purpose.",
      deadline: "2026-06-15",
    },
    {
      title: "Girls in STEM Fund",
      description: "Financial support for women pursuing engineering, medicine or data science programs.",
      amount: "₹75,000",
      eligibility: "Women in STEM degree programs.",
      deadline: "2026-07-01",
    },
    {
      title: "Study Abroad Application Grant",
      description: "Support for test fees, applications and counselling for students heading overseas.",
      amount: "₹50,000",
      eligibility: "Students applying to master's programs abroad.",
      deadline: "2026-08-10",
    },
  ]);

  console.log("Demo scholarships seeded.");
  await mongoose.disconnect();
}

main().catch(async (error) => {
  console.error(error);
  await mongoose.disconnect();
  process.exit(1);
});
