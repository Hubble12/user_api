step by step
1.réteg: projekt váza: könyvtárak létrehozása, csomagok letöltése, git+github+gitignore,
.env

2.réteg: adatbázis létrehozása (xampp) (sql-create.db.sql-nem szükséges, de infónak kellhet) config/index.js db/sequelize.js

3.réteg: model (User model), db:sync, db:seed

4.réteg: repository +        teszt user.repository.js + node test parancs

5.réteg: service réteg: utils-> AppError, service->repo függvényhívások.

6.réteg: controller réteg: service hívások definiálása, json response

7.réteg: routes, app.js, server.js

8.réteg: hibakezelő mw

9.réteg authenticate, authorize, mw, auth.service, auth.controller. + routes (auth, user)

10.réteg: TESZT - postman



1. npm init vagy npm init -y

2. csomagok telepítése (express, dotenv, mysql2, sequelize, bcrypt (jelszó hashelésre), jsonwebtoken)
npm i express dotenv mysql2 sequelize bcrypt jsonwebtoken

3. .env .env.example .gitignore fájlok

4. src source mappa

5. sql mappa (nem végleges)

6.src-be mappákat rakni (konzolban is lehet): 
cd src
mkdir  models repositories  services  controllers routes mw utils

7. kell még app.js és server.js

8. package.json-ban scripteket berakni
    "start": "node src/server.js",
    "db:sync": "node src/db/sync.js",
    "db:seed": "node src/db/seed.js"

npm run start (akkor az a script fut le amelyikre mutat a package.json start scriptje)