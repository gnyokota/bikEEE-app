FROM node:16.5-alpine

WORKDIR /usr/src/app

COPY package*.json yarn.lock ./

RUN yarn install 

COPY . .

RUN yarn build 

EXPOSE 5050

CMD ["yarn","start"]

