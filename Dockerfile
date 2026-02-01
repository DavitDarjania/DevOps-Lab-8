# 1. Use lightweight Node.js base image
FROM node:20-alpine

# 2. Create a non-root group and user
RUN addgroup -S appgroup && adduser -S appuser -G appgroup

# 3. Set working directory
WORKDIR /app

# 4. Copy package.json
COPY package.json .

# 5. Copy app source code
COPY app.js .

# 6. Change ownership to non-root user
RUN chown -R appuser:appgroup /app

# 7. Switch to non-root user
USER appuser

# 8. Expose application port
EXPOSE 3000

# 9. Run the application
CMD ["npm", "start"]