import { client } from "../db/client";

const result = await client.query(
  "select table_name from information_schema.tables where table_schema = 'public' order by 1",
);
console.table(result.rows);
await client.close();