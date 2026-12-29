import express from 'express';
import { createHandler } from 'graphql-http/lib/use/express';

import schema from './schema/index.js';

const app = express();

// Implement the schema in schema/index.js. The handler is already mounted at /graphql.
app.all('/graphql', createHandler({ schema }));

export default app;
