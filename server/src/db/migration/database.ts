import fs from "fs";
import fastcsv from "fast-csv";
import { Pool, Client } from "pg";

let stream = fs.createReadStream("bikeData.csv");
let csvData: any[]= [];

const pool = new Pool({
  host: "localhost",
  user: "postgres",
  database: "bikeee-db",
  password: "password",
  port: 8080,
});

const client = new Client();
const connectDB = async () => {
  try {
    await client.connect();
  } catch (error) {
    console.log(error.message);
  }
};

const createTable = async () => {
    await pool.query("CREATE TABLE data(Id integer NOT NULL PRIMARY KEY,Make VARCHAR(300) NOT NULL,Model VARCHAR(500) NOT NULL,Price NUMERIC NOT NULL, UserID INTEGER NOT NULL UNIQUE, Date DATE NOT NULL )";)
}

let csvStream = fastcsv
  .parse()
  .on("data", (data) => {
    csvData.push(data);
  })
  .on("end", () => {
    csvData.shift();

    connectDB();
    createTable(); 
      
    const query =
      "INSERT INTO data(Id, Make, Model, Price, UserID, Date) VALUES ($1,$2,$3,$4,$5,$6)";

    pool.connect((err, client, done) => {
      if (err) throw err;
      try {
        csvData.forEach((row) => {
          client.query(query, row, (err, res) => {
            if (err) {
              console.log(err.stack);
            } else {
              console.log("inserted " + res.rowCount + " row:", row);
            }
          });
        });
      } finally {
        done();
      }
    });
  });
stream.pipe(csvStream);