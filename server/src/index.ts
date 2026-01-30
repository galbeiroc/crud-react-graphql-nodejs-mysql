import * as dotenv from "dotenv";
dotenv.config();

import express from "express";
import { createHandler } from "graphql-http/lib/use/express";
import { ruruHTML } from "ruru/server";
import cors from "cors";
import { DataSource } from "typeorm";

import { schema } from "./Schema";
import { Users} from "./Entities/Users";

const main = async () => {
  const AppDataSource = new DataSource({
    type: "mysql",
    database: "GraphqlCRUD",
    username: "root",
    password: process.env.MYSQL_PASSWORD,
    logging: true,
    synchronize: false,
    entities: [Users],
  });
  await AppDataSource.initialize();

  const app = express();

  app.use(cors());
  app.use(express.json());
  app.use(
    "/graphql",
    createHandler({
      schema,
    }),
  );

  app.get("/", (_req, res) => {
    res.type("html");
    res.end(ruruHTML({ endpoint: "/graphql" }));
  });

  app.listen(4000, () => {
    console.log("API started on http://localhost:4000");
  });
};

main().catch((err) => console.log(err));
