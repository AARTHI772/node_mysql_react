const express = require("express");
const app = express();
const cors = require("cors");
require("dotenv").config();
const swaggerUi = require("swagger-ui-express");
const swaggerJsdoc = require("swagger-jsdoc");
const YAML = require("yamljs");
app.use(express.json());
app.use(cors());

const view_ProductRoute=require("./models/product")
const get_Products = require("./models/product")
const update_Products = require("./models/product")
const delete_products = require ("./models/product")
const add_students = require("./models/students");
const view_students = require("./models/students");
const update_students = require("./models/students");
const delete_students = require("./models/students");
const view_singleStudents = require("./models/students");
const search_students = require("./models/students");
const login_students = require("./models/login");
const register_students = require("./models/register");
const add_courses = require("./models/students");
const view_courses = require("./models/students");

const swaggerDocument = YAML.load("./swagger.yaml");

// USE ROUTES

app.use(view_ProductRoute);
app.use(get_Products);
app.use(update_Products);
app.use(delete_products);


app.use(add_students);
app.use(view_students);
app.use(update_students);
app.use(delete_students);
app.use(view_singleStudents);
app.use (search_students);
app.use(add_courses);
app.use(view_courses);
 
app.use(login_students);
app.use(register_students);

// START SERVER
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
app.use(
    "/api-docs",
    swaggerUi.serve,
    swaggerUi.setup(swaggerDocument)
);