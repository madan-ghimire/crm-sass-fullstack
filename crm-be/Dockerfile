FROM node:22-alpine

WORKDIR /app

COPY package.json pnpm-lock.yaml  ./
RUN npm install -g pnpm
ENV NODE_ENV=development

RUN pnpm install --frozen-lockfile

COPY . .

RUN pnpm dlx prisma generate

RUN pnpm run build

EXPOSE 8080

CMD ["node", "dist/server.js"]