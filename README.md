# Note that this README.md file refers to the backend. Please see the README.md file in the [frontend repository](https://github.com/MahalaCovey/PetShopAPIFrontend) for updated information on the final project.

# Project Description
This project is meant to emulate a pet shop with general pets such as cats, and specific pets such as Mr. Whiskers. It also allows customers to bookmark specific pets they like. 

This project contains four tables:  
general_pet
- general_pet_id
- species
- price
- in_use

specific_pet
- specific_pet_id
- general_pet_id
- name
- description
- sex
- in_use

customer
- customer_id
- first_name
- last_name
- email
- member_since
- in_use

bookmark
- bookmark_id
- specific_pet_id
- customer_id
- bookmarked_since
- in_use

## ERD
![ERD](PetShopERD.png)

# API Route List  
general_pet routes
- GET: http://localhost:3000/api/general_pets/
    - Shows all records in the general_pet table.
- GET: http://localhost:3000/api/general_pets/all/
    - Shows all records in the general_pet table and specific_pet table to satisy the relational query requirement.
- GET: http://localhost:3000/api/general_pets/id
    - Shows the specified record in the general_pet table by ID.
- POST: http://localhost:3000/api/general_pets/
    - Creates a record in the general_pet table.
    - Accepts "species" and "price" as Body variables. Everything else is auto-populated.
- PATCH: http://localhost:3000/api/general_pets/id
    - Edits the specified record in the general_pet table by ID.
    - Accepts "species" and "price" as Body variables. Everything else is auto-populated.
- DELETE: http://localhost:3000/api/general_pets/id
    - Soft deletes the specified record in the general_pet table by ID.

specific_pet routes
- GET: http://localhost:3000/api/specific_pets/
    - Shows all records in the specific_pet table.
- GET: http://localhost:3000/api/specific_pets/id
    - Shows the specified record in the specific_pet table by ID.
- POST: http://localhost:3000/api/specific_pets/
    - Creates a record in the specific_pet table.
    - Accepts "general_pet_id", "name", "description" and "sex" as Body variables. Everything else is auto-populated.
- PATCH: http://localhost:3000/api/specific_pets/id
    - Edits the specified record in the specific_pet table by ID.
    - Accepts "general_pet_id", "name", "description" and "sex" as Body variables. Everything else is auto-populated.
- DELETE: http://localhost:3000/api/specific_pets/id
    - Soft deletes the specified record in the specific_pet table by ID.

customer routes
- GET: http://localhost:3000/api/customers/
    - Shows all records in the customer table.
- GET: http://localhost:3000/api/customers/id
    - Shows the specified record in the customer table by ID.
- POST: http://localhost:3000/api/customers/
    - Creates a record in the customer table.
    - Accepts "first_name", "last_name", and "email" as Body variables. Everything else is auto-populated.
- PATCH: http://localhost:3000/api/customers/id
    - Edits the specified record in the customer table by ID.
    - Accepts "first_name", "last_name", and "email" as Body variables. Everything else is auto-populated.
- DELETE: http://localhost:3000/api/customers/id
    - Soft deletes the specified record in the customer table by ID.

bookmark routes
- GET: http://localhost:3000/api/bookmarks/
    - Shows all records in the bookmark table.
- GET: http://localhost:3000/api/bookmarks/id
    - Shows the specified record in the bookmark table by ID.
- POST: http://localhost:3000/api/bookmarks/
    - Creates a record in the bookmark table.
    - Accepts "specific_pet_id" and "customer_id" as Body variables. Everything else is auto-populated.
- PATCH: http://localhost:3000/api/bookmarks/id
    - Edits the specified record in the bookmark table by ID.
    - Accepts "specific_pet_id" and "customer_id" as Body variables. Everything else is auto-populated.
- DELETE: http://localhost:3000/api/bookmarks/id
    - Soft deletes the specified record in the bookmark table by ID.

# Setup Instructions
1. Clone my repository and open it in Visual Studio Code. 
2. Run the database.sql file to populate the database with CREATE and INSERT statements.
3. Use the suggested environmental variables below to run the project.
4. Use the "npm run dev" command in the Terminal to start the server.
5. Open Postman and use the above routes to run the project.

# Environmental Variable Requirements
- PORT= The port the application runs on. Ex: 3000
- NODE_ENV=development
- DATABASE_HOST= Database host. Ex: localhost
- DATABASE_USER= The database account username.
- DATABASE_PASSWORD= The database account password.
- DATABASE_NAME= The database name you assigned. Ex: pet_shop_db
- DATABASE_TYPE=mysql
