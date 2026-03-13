# Order Management System

This is a backend API for an Order Management System built using Node.js, Express.js, and MongoDB.

## Features

- Add Products
- Update Product Status (instock, outofstock, faulty)
- Get Faulty Products with Last Updated Details
- Get All Orders with Seller, Manufacturer, Product and Customer Details
- Get Most Ordered Products
- Get Total Orders and Revenue Grouped by Month
- Pagination implemented

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose

## Installation

Clone the repository

git clone <https://github.com/yourusername/order-management-system.git>

Go to project folder

cd order-management-system

Install dependencies

npm install

## Run the Server

npm start

Server runs on:

<http://localhost:5000>

## Database Restore

Use the backup file provided in the db-backup folder.

mongorestore --gzip --archive=db-backup/orderdb.gz

## API Testing

Import the Postman collection from the postman folder.

## API Endpoints

### Add Product

POST /api/products/add

### Update Product Status

PATCH /api/products/status/:id

### Get Faulty Products

GET /api/products/faulty

### Get Orders with Details

GET /api/orders?page=1&limit=10

### Most Ordered Products

GET /api/orders/most-ordered

### Monthly Orders & Revenue

GET /api/orders/monthly-report

## Author

Aparna
