# Coding Challenge BikEEE App

### Web version:

<br>
<img src='client/public/img/Screenshot.png' alt='web version'/>

### Mobile version:

<br>
<img src='client/public/img/iPhone.png' alt='Mobile version'/>

## Getting started with the server-side

### Working on the project

- Move into your the project directory: `cd ~/YOUR_PROJECTS_DIRECTORY`
- Move into the server directory: `cd server`
- Install the dependencies: `yarn install`

### Run the server

- Starts a server running at http://localhost:5050
- You can also define a port in the .env (IMPORTANT: if you change the PORT you need also change it in the `cd client/App.tsx` file)
- Run the production task: `yarn start`

#### IMPORTANT: if you change the PORT you need also change it in the `cd client/App.tsx` file

#### IMPORTANT: do not delete the `overviewData.csv` either from the `dist` or `src` folders

## Run the test in the server-side:

- Move into the server directory: `cd server`
- First start the server: `yarn dev`
- Install the dependencies: `yarn test`

## Getting started with the client-side

#### IMPORTANT: you need to start the server before running the client, because data is fetched from the server-side. If you forget to start the server, start it and then reload the webpage.

- Move into the server directory: `cd server`
- First start the server: `yarn dev`
- In another terminal move into the client directory: `cd client`
- Install the dependencies: `yarn install`

### `yarn start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### `yarn test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `yarn build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### Additional topics I will tackle:

1. The docker files are a further step, they will allow me to connect my Web App with the database. Therefore instead of getting the data from the .csv file, I will get the data from de DB.

2. Create filters to sort the products by most frequently advertised, least frequently advertised, by average price, by manufacturer, etc.

3. Run unit tests from the frontend;

4. Create another section for buyers and sellers. They will have different permissions that will allow them to perform different tasks, such as, add a review, add advertsing and buying experience. For it, I will imprement different routes with React-router and the use of tokens with JSON Web Token(JWT).
