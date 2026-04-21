# Flexible Journey Planner (Front-end application)

This project is built using React + Vite and was initially created based on a template mentioned in [this guide](https://dev.to/igorcastilhos/connecting-a-react-frontend-with-a-nodejs-express-backend-4d82). This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.
 

> **NOTE**: This application serves as the front-end and therefore requires a back-end to provide all the data it needs to work (via an API). So, please start the backend first by going to the Readme in the back-end code, before coming back here to carry on.

> **TLDR**: On a target system that already has npm (version 10 or above) installed, please use the following commands to get the application up and running.  
`npm i`  
`npm run dev`

### Step 1. Node Package Manager (npm)

npm is required on any system where this project needs be built and run. If node and npm are already available on the target system, then please skip to Step 2.

If npm is not already installed, please follow the advice on [this npm Docs page](https://docs.npmjs.com/downloading-and-installing-node-js-and-npm) which has instructions for Linux, Windows and Mac. 

> **NOTE** The project was built and tested using Windows System for Linux (WSL). While the steps for installing npm itself might differ between systems, the steps given for installing and running the application after npm has been installed, should be the similar regardless of the system. The application has been tested on WSL (node v23.0.0, npm v10.9.0) and Windows (node v20.18.0, npm v10.8.2).

As advised on the [npm Docs page](https://docs.npmjs.com/downloading-and-installing-node-js-and-npm), please use nvm if installing on MacOS or Linux as it makes it easy to switch between versions. The steps for installing nvm are provided on the [nvm GitHub homepage](https://github.com/nvm-sh/nvm). 

The command for installing nvm is reproduced here for easy reference

` curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.4/install.sh | bash`

Once nvm is installed, please use it to list installable versions of node using `nvm ls`. 
Once nvm is installed, installing node is then just a matter of selecting the required version (in this case, any version greater than 20) and select a particular version of node to install using its label, for example, `nvm install 25 or nvm install stable`

### Step 2. Install all dependencies

This step assumes that npm (version 10 or above) is already installed on the target system. Please navigate to the root of the project which holds the package.json file along with vite.config.js

Run the command `npm install` or `npm i` to ensure that all the modules that the projects depend upon are downloaded and available under a newly created directory called node_modules.

### Step 3. Start the front-end application 

Run the command `npm run dev` to start the application. The front-end application will then be served at http://localhost:5173.

If the back-end application was already running before this front-end application was started, going to the homepage will load a functional search screen. However, if the following screen shows with an error message, it is likely that the back-end application is not up and running.
![Backend not running](/readme_images/Stations_Load_Fail.png)



