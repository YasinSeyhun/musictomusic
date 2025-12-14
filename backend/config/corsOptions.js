const envOrigins = process.env.FRONTEND_URL
  ? process.env.FRONTEND_URL.split(',').map(url => url.trim())
  : [];

const defaultOrigins = ['http://localhost:3000', 'http://127.0.0.1:3000'];
const allowedOrigins = [...new Set([...envOrigins, ...defaultOrigins])];

const corsOptions = {
  origin: function (origin, callback) {
    if (!origin) {
      console.log('CORS: No origin header - allowing (same-origin or mobile app)');
      return callback(null, true);
    }

    if (allowedOrigins.includes('*')) {
      console.log('CORS: Wildcard allowed - allowing');
      return callback(null, true);
    }

    if (allowedOrigins.includes(origin)) {
      console.log(`CORS: Origin ${origin} is allowed (exact match)`);
      return callback(null, true);
    }

    // Vercel URL pattern check
    const isVercelApp = origin.includes('.vercel.app');
    if (isVercelApp) {
      console.log(`CORS: Vercel app origin ${origin} - allowing`);
      return callback(null, true);
    }

    console.error(`CORS: Origin ${origin} is NOT allowed`);
    console.error('Allowed origins:', allowedOrigins);
    callback(new Error(`Not allowed by CORS: ${origin}`));
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  preflightContinue: false,
  optionsSuccessStatus: 204
};

module.exports = corsOptions;
