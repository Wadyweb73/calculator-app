import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const getCalculations = query({
  handler: async (context) => {
    const calculations = await context.db.query("calculations").order("desc").collect();

    return calculations;
  }
})

export const addCalculation = mutation({
  args: { expression:v.string(), result:v.string() },
  handler: async (context, args) => {
    const todo = await context.db.insert("calculations", {
      expression: args.expression,
      result: args.result
    });

    return todo;
  }
})

export const deleteCalculationHistory = mutation({
  args: { id:v.id("calculations") },
  handler: async (context, args) => {
    const todos = await context.db.get("calculations", args.id);

    if (todos) {
      context.db.delete(args.id);
    }
    else {
      throw new Error("Calculation Not Found!");
    }
  }
})