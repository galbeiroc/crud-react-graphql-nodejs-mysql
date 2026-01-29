import * as dotenv from "dotenv";
dotenv.config();

import express from "express";
import { createHandler } from "graphql-http/lib/use/express";
import cors from "cors";
import { DataSource } from "typeorm";

const main = async () => {
  const AppDataSource = new DataSource({
    type: "mysql",
    database: "GraphqlCRUD",
    username: "root",
    password: process.env.MYSQL_PASWWORD,
    logging: true,
    synchronize: false,
    entities: []
  });
  await AppDataSource.initialize();

  const app = express();

  app.use(cors());
  app.use(express.json());
  /* app.use(
    "/graphql",
    createHandler({
      schema,
    }),
  ); */
  app.listen(4000, () => {
    console.log("server started on localhost:4000");
  });
};

main().catch((err) => console.log(err));
