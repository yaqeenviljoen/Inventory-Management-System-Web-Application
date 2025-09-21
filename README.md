<p align="center">
  <img src="docs/Logo.png" alt="Project Logo" width="200"/>
</p>

<h2 align="center"><b><span style='color:#A56CFF'>Baby</span><span style='color:#FF3F8C'>Bargains</span> <span style='color:#4A5BFF'>IMS</span></b></h2>
<p align="center">A MongoDB-based inventory tracker.</p>

## Authors
Yaqeen Viljoen

Adam Motala

Razeen Brey

## Notes to Yaqeen
For the changes I made to MongoDB to reflect on your local instance please follow below.

### Clear previous MongoDB
```bash
docker compose up -d
```
- Then run
```bash
docker exec -it babybargains-ims-mongo-1 mongosh
```
- This will enter you into the MongoDB Shell.
- Now to delete the old MongoDB
```bash
use babybargains
db.dropDatabase()
```
- Should get a response like `{ ok: 1, dropped: 'babybargains' }`
- Now exit the MongoDB Shell
```bash
exit
```
- Shut down all docker containers
```bash
docker compose down
```
- Now re-run the seeding script (must have execute permissions `chmod +x filename`)
```bash
./init.sh
```
- Now the new clean db should be seeded.

## How to use routes
- I see you are using Axios, in my older versions we had the db naming error and a bunch of other errors, these should all be resolved.
- Try something like this if it makes sense.
- We call if it doesnt
```jsx
// App.jsx
import React, { useEffect } from "react";
import axios from "axios";

export default function App() {
  useEffect(() => {
    // ---- GET example ----
    // get branch (can search with any field -> see db/seed.js for all fields)
    axios
      .get("http://localhost:8000/search/branch", {
        params: { branchID: "RND456" },
      })
      .then((res) => console.log("GET /search/branch:", res.data))
      .catch((err) => console.error(err));

    // get employee
    axios
      .get("http://localhost:8000/search/employee", {
        params: { emplName: "Alice Johnson" },
      })
      .then((res) => console.log("GET /search/employee:", res.data))
      .catch((err) => console.error(err));

    // get item
    axios
      .get("http://localhost:8000/search/item", {
        params: { itemDesc: "Organic baby formula - stage 1" },
      })
      .then((res) => console.log("GET /search/item:", res.data))
      .catch((err) => console.error(err));
    // ---- POST example ----
    axios
      .post("http://localhost:8000/add/branch", {
        branchID: "TEST123",
        branchName: "Test Branch",
        branchManager: "John Doe",
        branchContact: "1234567890",
      })
      .then((res) => console.log("POST /add/branch:", res.data))
      .catch((err) => console.error(err));

    // ---- PATCH example ----
    axios
      .patch("http://localhost:8000/edit/branch/TEST123", {
        branchName: "Updated Branch Name",
      })
      .then((res) => console.log("PATCH /edit/branch:", res.data))
      .catch((err) => console.error(err));

    // ---- DELETE example ----
    axios
      .delete("http://localhost:8000/delete/branch/TEST123")
      .then((res) => console.log("DELETE /delete/branch:", res.data))
      .catch((err) => console.error(err));
  }, []);

  return <h1>Check the browser console for axios API test results</h1>;
}
```
