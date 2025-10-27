# Käytetään virallista Node.js-imagea pohjana
FROM node:18-alpine

# Asetetaan työhakemisto
WORKDIR /app

# Kopioidaan package.json ja asennetaan riippuvuudet
COPY package.json .
RUN npm install

# Kopioidaan sovelluksen koodi
COPY app.js .

# Palvelu kuuntelee portissa 3000
EXPOSE 3000

# Käynnistetään sovellus
CMD ["npm", "start"]
