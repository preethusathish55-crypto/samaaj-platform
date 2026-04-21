import { Router } from "express";
import { asyncHandler } from "../utils/async-handler.js";

const router = Router();

function createReply(message = "") {
  const text = String(message).toLowerCase();

  if (text.includes("profile") || text.includes("complete my profile")) {
    return {
      reply:
        "Start with your profile so every module works better. Add your full name, community, city, phone and a short bio. Once that is done, open Networking or Jobs based on your goal.",
      suggestions: ["Open profile", "Save community details", "Explore networking"],
    };
  }

  if (text.includes("job") || text.includes("career") || text.includes("internship")) {
    return {
      reply:
        "For jobs, open the Jobs module and search by role, city or company. Keep your profile updated first so applications and introductions feel more trustworthy.",
      suggestions: ["Browse job opportunities", "Update my profile", "Show networking"],
    };
  }

  if (text.includes("network") || text.includes("business") || text.includes("supplier") || text.includes("investor")) {
    return {
      reply:
        "Networking is best for businesses, founders, suppliers, partners and investors. You can browse community businesses or post a requirement when you need something specific.",
      suggestions: ["Browse businesses", "Post requirement", "See events"],
    };
  }

  if (text.includes("event") || text.includes("meetup") || text.includes("festival")) {
    return {
      reply:
        "Use Events to discover community meetups, business summits, celebrations and charity drives. It is a good next step after building your profile and local network.",
      suggestions: ["Explore events", "Show education", "How do I join?"],
    };
  }

  if (text.includes("education") || text.includes("scholarship") || text.includes("mentor") || text.includes("study")) {
    return {
      reply:
        "Education Support is for scholarships, mentorship, alumni help and study-abroad guidance. Start by browsing available programs, then apply with a complete profile.",
      suggestions: ["Browse scholarships", "Find mentors", "Complete profile"],
    };
  }

  if (text.includes("matrimony") || text.includes("marriage") || text.includes("partner")) {
    return {
      reply:
        "Matrimony is designed for respectful, verified introductions. First create your profile with accurate details, then browse profiles and express interest thoughtfully.",
      suggestions: ["Create matrimony profile", "Browse matches", "What details are needed?"],
    };
  }

  return {
    reply:
      "I can guide you across profile setup, networking, jobs, events, education and matrimony. Tell me what you want to achieve first, and I’ll point you to the right module.",
    suggestions: ["Help me get started", "Show jobs", "Show networking"],
  };
}

router.post(
  "/chat",
  asyncHandler(async (req, res) => {
    const { message } = req.body ?? {};
    const result = createReply(message);
    res.json(result);
  }),
);

export default router;
