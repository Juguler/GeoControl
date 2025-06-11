FROM node:latest
WORKDIR /geocontrol
COPY . .
RUN npm install
RUN npm run create-root
EXPOSE 3001
CMD ["npm" , "start"]

