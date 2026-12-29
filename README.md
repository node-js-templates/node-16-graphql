# GraphQL Real-estate Booking API

Create a GraphQL API for users, real estates, and bookings.

The starter already contains three Mongoose models:

- `User`
- `Realestate`
- `Booking`

<img src="./readme-pictures/entities.png" width="550">

A user can own many real estates. A user can also book real estates. The booking entity stores that relation.

Serve the API at `POST /graphql`. The starter already mounts that path. Implement the schema, queries, mutations, and nested resolvers in `schema/index.js`.

## Queries

Return all documents for each collection:

- `users`
- `realestates`
- `bookings`

Example queries:

<img src="./readme-pictures/queries.png" width="550">

Related fields must resolve at any depth. For example, `users { ownedRealestates { owner { email } } }` and `bookings { realestate { owner { email } } }` must both work.

`from`, `to`, `createdAt`, and `updatedAt` on a booking must be returned as ISO-8601 strings, for example `2023-05-10T00:00:00.000Z`.

## Mutations

Implement these mutations and take argument names from the examples:

- `userCreate(email, password)`
- `realestateCreate(address, price, title, owner)`
- `bookingCreate(realestateId, userId)`
- `bookingDelete(bookingId)`

Example mutations:

<img src="./readme-pictures/mutations.png" width="550">

`userCreate` stores the password as given. Password hashing is not required. The mutation response must return `password: null`.

`realestateCreate` must save the new real estate and append it to the owner's `ownedRealestates` list. The mutation response must be able to return that updated list.

`bookingDelete` must return the deleted booking, including the related `user` and `realestate`, and then remove it from the database.

## Local database

Tests use an in-memory MongoDB and do not read `config.env`.

To run the server locally, put your database connection string in `config.env`. `<PASSWORD>` is substituted in `server.js`.

```bash
npm install
npm test
npm start
```
