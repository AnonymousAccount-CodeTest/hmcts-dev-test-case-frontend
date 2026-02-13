# HMCTS Dev Test Frontend
This will be the frontend for the brand new HMCTS case management system.

# About

The intention of this project is to build a docker image called 'test-frontend:latest'. This will then be used in the repo: https://github.com/AnonymousAccount-CodeTest/dts-developer-challenge to run the entire application end to end (That is: frontend, backend + database containers).

# How to build - Development

In order to build this application for development follow the below steps:
1) Run `npm install`
2) Run `npm run dev` and the application should start running on http://localhost:5173/. - This project uses vite so when you make changes to components within react the page will automatically be updated to reflect this using HMR.

To run tests run `npm test`.

# Building the docker image

From the root of the project (Where the Docker file is), run `docker build . -t test-frontend:latest`

This then means a docker image will be build locally and ready to use. Please go to https://github.com/AnonymousAccount-CodeTest/dts-developer-challenge and follow the README.md there to run the full project end to end.

