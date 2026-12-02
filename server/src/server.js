import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import { rateLimit } from 'express-rate-limit'
import helmet from 'helmet'
import mongoose from 'mongoose';
import { port, clientOrigins, JWT_Secret } from './config/config.js';
import connectDB from './config/db.js';
import userRouter from './routers/user.router.js';
import memberRouter from './routers/members.router.js';

const app = express();

// Trust the first reverse proxy (Render) so rate limiting and secure cookies work properly.
app.set('trust proxy', 1);

app.use(express.json());
app.use(cookieParser());
app.use(
    cors({
        origin: (origin, callback) => {
            // Allow requests without an Origin header (health checks, server-to-server, curl).
            if (!origin) return callback(null, true);
            const normalized = origin.replace(/\/+$/, '');
            if (clientOrigins.includes(normalized)) {
                return callback(null, true);
            }
            return callback(null, false);
        },
        credentials: true
    })
);
app.use(helmet());

app.use(
    rateLimit({
        windowMs: 10 * 60 * 1000,
        max: 100,
        message: 'Rate limit exceeded'
    })
)

app.get('/', (req, res) => {
    res.status(200).json({ status: 'OK', service: 'members-management-api' });
});

// Health check — reports the ACTUAL database connection state.
app.get('/api/health', (req, res) => {
    // 1 = connected, 2 = connecting, 3 = disconnecting, 0/99 = disconnected
    const dbConnected = mongoose.connection.readyState === 1;
    res.status(dbConnected ? 200 : 503).json({
        status: 'OK',
        server: 'running',
        database: dbConnected ? 'connected' : 'disconnected'
    });
});

app.use('/api/users', userRouter)
app.use('/api/members', memberRouter)

// 404 handler
app.use((req, res) => {
    res.status(404).json({ status: false, message: 'Route not found' });
});

// Centralized error handler
app.use((err, req, res, next) => {
    console.error('Unhandled error:', err.message);
    res.status(err.status || 500).json({ status: false, message: err.message || 'Internal server error' });
});

const startServer = async () => {
    if (!JWT_Secret) {
        console.error('FATAL: No JWT_SECRET provided. Set JWT_SECRET in your environment.');
        process.exit(1);
    }
    try {
        await connectDB();
        app.listen(port, () => {
            console.log(`server listening on port ${port}`);
        });
    } catch (err) {
        // connectDB already logged the reason; do not start accepting requests.
        console.error('Failed to start server: database connection unsuccessful.');
        process.exit(1);
    }
};

startServer();