export function serializeUser(user) {
  return {
    id: String(user._id),
    email: user.email,
    full_name: user.fullName || "",
    community: user.community || null,
    city: user.city || null,
    phone: user.phone || null,
    bio: user.bio || null,
    roles: user.roles || ["member"],
    legacy_supabase_id: user.legacySupabaseId || null,
  };
}

export function serializeDoc(doc, extra = {}) {
  const plain = typeof doc.toObject === "function" ? doc.toObject() : doc;
  return {
    ...Object.fromEntries(
      Object.entries(plain).map(([key, value]) => {
        if (key === "_id") return ["id", String(value)];
        if (key === "__v") return [key, undefined];
        if (value && typeof value === "object" && value.constructor?.name === "ObjectId") {
          return [key, String(value)];
        }
        return [key, value];
      }),
    ),
    ...extra,
  };
}
