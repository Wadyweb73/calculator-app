import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  calculations: defineTable({
    expression: v.string(),
    result: v.string()
  })
});