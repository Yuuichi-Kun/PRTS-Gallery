import { swagger } from "@elysiajs/swagger";
import { Elysia, t } from "elysia";
import { db } from "./db";
import { operatorsTable } from "./schema";
import { cors } from "@elysiajs/cors";

const app = new Elysia()
    .use(cors())
    .use(swagger())
      .model({
        character: t.Object({
          name: t.String({
            minLength: 1,
            error: "Operator name cannot be empty!"
          }),
          rarity: t.Number({
            minimum: 1, 
            maximum: 6,
            error: "Rarity must be between 1 and 6!"
          }),
          class: t.String({
            minLength: 1,
          })
        })
      })
      .decorate('db', db)
      .get("/character", async ({ db }) => {
        const allOperators = await db.select().from(operatorsTable);
        return allOperators;
      })
      .post("/add-operators", async ({ db, body }) => {
        await db.insert(operatorsTable).values({
          name: body.name,
          rarity: body.rarity,
          class: body.class
        });
        return {
          message: "Operator deployed successfully",
        }
      }, {
        body: "character",
      })
    .listen(3000)

console.log("Server running at http://localhost:3000");
