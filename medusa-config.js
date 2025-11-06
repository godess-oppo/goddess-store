const { 
  DATABASE_URL = "sqlite://./medusa-db.sqlite",
  REDIS_URL = "redis://localhost:6379",
  JWT_SECRET = "dev-jwt-secret-change-in-production",
  COOKIE_SECRET = "dev-cookie-secret-change-in-production"
} = process.env

module.exports = {
  projectConfig: {
    database_url: DATABASE_URL,
    database_type: "sqlite",
    redis_url: REDIS_URL,
    jwt_secret: JWT_SECRET,
    cookie_secret: COOKIE_SECRET,
    http: { 
      compression: { 
        enabled: false
      }
    },
    worker_mode: "shared",
    admin_cors: "http://localhost:7001",
    store_cors: "http://localhost:8000"
  },
  plugins: [
    `medusa-fulfillment-manual`,
    `medusa-payment-manual`,
  ],
  featureFlags: {
    analytics: false,
    workflows: false,
    product_categories: true,
    sales_channels: true
  },
  modules: {}
}
