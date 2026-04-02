# -- project setup --

npm install -g typescript

1. npm init --y
2. tsc --init
3. npm i @types/node 
4. npm i -g ts-node
5. npm i express @types/express
6. npm i @prisma/client
7. npm i joi
8. npm i winston
9. npm i -D prisma
10. npm i -D jest
11. npm i -D ts-jest
12. npm i -D @types/jest
13. npm i -D supertest
14. npm i -D @types/supertest
15. npm i -D tsx
16. npm i -D dotenv
17. npx prisma init --datasource-provider postgresql
18. npm i swagger-ui-express swagger-jsdoc
19. npm i -D @types/swagger-ui-express
20. npm install jsonwebtoken 
21. npm install bcrypt  
22. npm install cors  
23. npm install helmet  
24. npm install morgan  
25. npm install zod   
26. npm install @types/bcrypt    
27. npm install @types/jsonwebtoken   
28. npm install @types/cors   
29. npm install @types/morgan 
30. npm i @asteasolutions/zod-to-openapi


-- Migration --
npx prisma format
npx prisma validate
npx prisma migrate dev --name init
npx prisma generate
rm -rf prisma/migrations/migration_name (Remove Migration)


-- Credentials --

Donor
{
  "email": "donor1@example.com",
  "password": "Pa$$w0rd@321"
}

Hospital
{
  "email": "admin@citycarehospital.org",
  "password": "Pa$$w0rd@321"
}

Admin
{
  "email": "superadmin@example.com",
  "password": "Pa$$w0rd@321"
}

