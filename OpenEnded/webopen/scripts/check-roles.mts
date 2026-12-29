import { client } from "../db/client";

const result = await client.query(
  "select table_name, column_name from information_schema.columns where (table_name = 'users' and column_name = 'role') or (table_name = 'bookings' and column_name = 'user_id')",
);
console.table(result.rows);
await client.close();