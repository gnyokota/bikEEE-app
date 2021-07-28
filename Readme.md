# Coding Challenge BikEEE App

### Web version:

<br>
<img style="text-align:center" src='client/public/img/Screenshot.png' alt='web version'/>

### Mobile version:

<br>
<p align="center">
<img style="text-align:center" width="300px" src='client/public/img/iPhone.png' alt='Mobile version'/>
</p>

## Getting started with the server-side

### Server in development mode:

- Move into the project directory: `cd ~/YOUR_PROJECTS_DIRECTORY`
- Move into the server directory: `cd server`
- Install the dependencies: `yarn install` or `npm install`
- Run the development task: `yarn dev` or `npm run dev`
- The server will run at http://localhost:5050/api/v1/overviews
- You can also define a port in the .env, but remember to change the PORT in the `client: App.tsx` file: http://localhost:{PORT}/api/v1/overviews).

### Server in production mode:

- Run the build task: `yarn build` or `npm run build`
- Copy the .csv file in the `src` and paste it in the `dist` folder
- Run the production task: `yarn start` or `npm run start`

#### IMPORTANT: if you change the PORT you need also change it in the `client - App.tsx` file

#### IMPORTANT: do not delete the `overviewData.csv` from `src` or `dist` folders, if you do, the app will crash.

### Run the test in the server-side:

- In the server directory: `cd server`
- First start the server: `yarn dev` or `npm run dev`
- In another terminal run the tests while the server is running: `yarn test` or `npm run test`

## Getting started with the client-side

- Move into the server directory: `cd server`
- First start the server: `yarn dev` or `npm run dev`

#### IMPORTANT: you need to start the server before running the client. The data is fetched from the server-side. If you forget to start the server, start it and then reload the webpage in the client-side.

- In another terminal move into the client directory: `cd client`
- Install the dependencies: `yarn install` or `npm install`

- Run the client-app in the development mode: `yarn start` or `npm start`

### `yarn start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### `yarn build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### Additional topics I will tackle:

1. The docker files are for a further step, they will allow me to connect my Web App with the database. Therefore, instead of getting the data from the .csv file, I will get the data from de DB.

2. Create filters in the client-side to sort the products by most frequently advertised, least frequently advertised, by average price, by manufacturer, etc.

3. Run unit tests for the frontend;

4. In the overviewCard component, set a dynamic number to slice the array, if the items 3 and 4 have the same frequency of advertising, both should be displayed.

5. Create another section for buyers and sellers. They will have different permissions that will allow them to perform different tasks, such as, add a review, add advertising and buying experience. For it, I will implement different routes with React-router and the use of tokens with JSON Web Token(JWT).
