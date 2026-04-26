# Flexible Journey Planner (Front-end application)

### 1. What the software does?
The aim of this project was to build a journey planner that accommodates end-users who are novices or who experience challenges when there are no clear directions. This codebase holds the code for the front-end layer of this application. 

### 2. Core features implemented
The front-end layer
* allows an end-user to find the shortest path between two stations either as a Novice or Regular user on the homepage (/) and at the relative path (/single)
* allows an end-user to compare the shortest paths between two stations at the relative path (/compare). The user can use a combination of options of Weight Type and Result Type
  * Weight type determines the weight used for the vertices in the graph, either the runtime between stations or the distance between them or even a fixed weight.
  * Result type allows the user to either see a summary or all the stops on the shortest paths
* provides a responsive experience, so end-users could use it from a range of devices including mobile phones


### 3. Setup and run instructions
This project is built using React + Vite and was initially created based on a template mentioned in [this guide](https://dev.to/igorcastilhos/connecting-a-react-frontend-with-a-nodejs-express-backend-4d82). This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.
 

> **NOTE**: This application serves as the front-end and therefore requires a back-end to provide all the data it needs to work (via an API). So, please start the backend first by going to the Readme in the back-end code, before coming back here to carry on.

> **TLDR**: On a target system that already has npm (version 10 or above) installed, please use the following commands to get the application up and running.  
`npm i`  
`npm run dev`

#### Step 3.1. Node Package Manager (npm)

npm is required on any system where this project needs be built and run. If node and npm are already available on the target system, then please skip to Step 2.

If npm is not already installed, please follow the advice on [this npm Docs page](https://docs.npmjs.com/downloading-and-installing-node-js-and-npm) which has instructions for Linux, Windows and Mac. 

> **NOTE** The project was built and tested using Windows System for Linux (WSL). While the steps for installing npm itself might differ between systems, the steps given for installing and running the application after npm has been installed, should be the similar regardless of the system. The application has been tested on WSL (node v23.0.0, npm v10.9.0) and Windows (node v20.18.0, npm v10.8.2).

As advised on the [npm Docs page](https://docs.npmjs.com/downloading-and-installing-node-js-and-npm), please use nvm if installing on MacOS or Linux as it makes it easy to switch between versions. The steps for installing nvm are provided on the [nvm GitHub homepage](https://github.com/nvm-sh/nvm). 

The command for installing nvm is reproduced here for easy reference

` curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.4/install.sh | bash`

Once nvm is installed, please use it to list installable versions of node using `nvm ls`. 
Once nvm is installed, installing node is then just a matter of selecting the required version (in this case, any version greater than 20) and select a particular version of node to install using its label, for example, `nvm install 25 or nvm install stable`

#### Step 3.2. Install all dependencies

This step assumes that npm (version 10 or above) is already installed on the target system. Please navigate to the root of the project which holds the package.json file along with vite.config.js

Run the command `npm install` or `npm i` to ensure that all the modules that the projects depend upon are downloaded and available under a newly created directory called node_modules.

#### Step 3.3. Start the front-end application 

Run the command `npm run dev` to start the application. The front-end application will then be served at http://localhost:5173.

If the back-end application was already running before this front-end application was started, going to the homepage will load a functional search screen. However, if the following screen shows with an error message, it is likely that the back-end application is not up and running.
![Backend not running](/readme_images/Stations_Load_Fail.png)

If all has gone well, the homepage will load up without any errors and allow the end-user to find paths between stations using the variety of options described in the section 2 above.

### 4. Known limitations
* As stated above, the purpose of this application was to demonstrate that it is possible to build an inclusive experience for users of varying abilities. It was not to provide the extensive range of options that the TfL app does.
* It is possible or even likely that the shortest path shown by this application will be different from the one shown by the TfL app. There are multiple reasons why that might be the case:
  * The algorithm will calculate the shortest path blindly and will not consider whether the shortest path is cognitively the simplest. For example, it might get a user to switch to the Victoria line at Finsbury park on their way to Central London even though that is not necessary.
  * This application does not deal with real time delays.
  * This application does not cater for transit times as sometimes it can take quite a while to move from one platform to another, an example of this being Bank station.
* This application loaded data only for tube stations. Stations on the Elizabeth line, the DLR and the Overground were not loaded due to time and technical constraints and because it was not part of the goal of the project.
* Building a graph of the tube stations and a summary of the shortest path took the bulk of the time on the project. There are still some odd scenarios that do not work under the current technical design.
  * The line between Waterloo and Bank is displayed as being the Northern Line. While it was possible to identify the cause of this issue, it was not possible to solve this issue before the deadline. However, this seems to be an edge case; the summary should display the correct line for most journeys.
  * The application fails for searches where Heathrow Terminal 4 is the destination. Unfortunately, this issue was found too late in the day. Again, this is probably an edge case as Terminal 4 lies on a unidirectional path.
* The application is stateless. A decision was made to not require users to login and therefore to store search criteria. As a result, a particular search result disappears after some time when the application stays idle. 