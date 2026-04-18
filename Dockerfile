# Copyright 2021 Google LLC
# Licensed under the Apache License, Version 2.0 (the "License");
# you may not use this file except in compliance with the License.
# You may obtain a copy of the License at
#      http://www.apache.org/licenses/LICENSE-2.0
# Unless required by applicable law or agreed to in writing, software
# distributed under the License is distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
# See the License for the specific language governing permissions and
# limitations under the License.

# Use the official lightweight Node.js image.
# https://hub.docker.com/_/node

# Step 1: Build the React app
FROM node:24 AS build-step
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Step 2: Serve the app using a lightweight server
FROM node:24-slim
RUN npm install -g serve
WORKDIR /app
# Copy only the built folder from the previous step
COPY --from=build-step /app/build ./build
# Serve the folder on the $PORT provided by Cloud Run
CMD ["sh", "-c", "serve -s build -l $PORT"]