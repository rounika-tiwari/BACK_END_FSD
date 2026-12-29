# BACK_END_FSD

Node.js, Express, MongoDB and React work for FSD Workshop-I.

**Live website:** _not deployed yet_ ([deployment steps](FSD_Workshop_Experiments/Experiment-12-Student-Management-System/README.md#deploy-on-render))

## Project

[Campus Help Desk](Campus-Help-Desk): report campus problems and track them until they are fixed (MERN).

## Experiments

| No. | Experiment |
|-----|------------|
| 1 | [Events and the event loop](FSD_Workshop_Experiments/Experiment-01-Events-and-Event-Loop) |
| 2 | [CRUD operations on files](FSD_Workshop_Experiments/Experiment-02-File-CRUD) |
| 3 | [Basic HTTP server](FSD_Workshop_Experiments/Experiment-03-HTTP-Server) |
| 4 | [Basic GraphQL API](FSD_Workshop_Experiments/Experiment-04-GraphQL-API) |
| 5 | [GET, POST, PUT and DELETE routes](FSD_Workshop_Experiments/Experiment-05-HTTP-Routes) |
| 6 | [Express server with HTML pages](FSD_Workshop_Experiments/Experiment-06-Express-HTML-Pages) |
| 7 | [MongoDB setup](FSD_Workshop_Experiments/Experiment-07-MongoDB-Setup) |
| 8 | [MongoDB CRUD operations](FSD_Workshop_Experiments/Experiment-08-MongoDB-CRUD) |
| 9 | [Student REST API](FSD_Workshop_Experiments/Experiment-09-Student-REST-API) |
| 10 | [Library API with a clean project structure](FSD_Workshop_Experiments/Experiment-10-Library-API) |
| 11 | [Dockerized Node.js and MongoDB app](FSD_Workshop_Experiments/Experiment-11-Docker-Notes-API) |
| 12 | [Student Management System (MERN, Docker, Render)](FSD_Workshop_Experiments/Experiment-12-Student-Management-System) |

## Assignments

The five MERN assignments are in [FSD_MERN_Assignments](FSD_MERN_Assignments).

## Other work

- [ASSIGNMENT](ASSIGNMENT): earlier assignments
- [CLASSWORK](CLASSWORK): classwork

## Setup

Install [Node.js](https://nodejs.org) 22 or later and [MongoDB](https://www.mongodb.com/try/download/community), then:

```
git clone https://github.com/rounika-tiwari/BACK_END_FSD.git
cd BACK_END_FSD
```

Open the folder you want and follow its README. Folders with a `package.json` need `npm install` first.

## Environment variables

| Variable | Used by | Purpose |
|----------|---------|---------|
| MONGO_URI | Experiments 7 to 12, Assignments 1, 2 and 5 | MongoDB connection string |
| PORT | All servers | Port to listen on |

Projects with a `.env.example` file read these from `.env`. For the others, set them in the terminal. Never commit `.env`.
