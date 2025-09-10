# BackendManual
> Version 1 \
> Date 10 Sept 2025

```bash
# How to start all docker containers (i.e. run the code)
docker compose up
```

Now you can consult `http://localhost:8000/docs#/` for an in-depth overview of each route.

```bash
# How to start all docker containers (i.e. safely close the program)
docker stop $(docker ps -q)
```

Available routes:
- `POST`
    - `Addbranch`
    - `Addemployee`
    - `Addsupplier`
    - `Addorder`
    - `Addtransfer`
    - `Additems`
    - `Additemsb`
    - `Getsupplier`
    - `Getorder`
    - `Gettransfer`
    - `Removebulkitem`

- `GET`
    - `Getbranch`
    - `GetEmployee`
    - `GetItem`

- `DELETE`
    - `Removebranch`
    - `Removeemployee`
    - `Removesupplier`
    - `Removeorder`
    - `Removetransfer`
    - `RemoveItem`

- `PATCH`
    - `Editbranch`
    - `Editemployee`
    - `Editsupplier`
    - `Editorder`
    - `Edittransfer`
    - `Edititem`