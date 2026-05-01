FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# Expose the Next.js port
EXPOSE 3000

# Next.js telemetry disable (optional but recommended)
ENV NEXT_TELEMETRY_DISABLED 1

CMD ["npm", "run", "dev"]