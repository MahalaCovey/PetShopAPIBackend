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
## general_pet routes
- http://localhost:3000/api/general_pets/


# Setup Instructions

# Environmental Variable Requirements
