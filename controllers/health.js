import { connection } from 'mongoose';

async function handleHealthCheck(req, res) {
  try {
    // Check MongoDB connection
    const dbState = connection.readyState;
    const dbStatus = dbState === 1 ? 'connected' : 
                    dbState === 2 ? 'connecting' : 
                    dbState === 3 ? 'disconnecting' : 'disconnected';
    
    // Get basic stats
    const uptime = process.uptime();
    const memoryUsage = process.memoryUsage();
    
    res.status(200).json({
      status: 'healthy',
      timestamp: new Date().toISOString(),
      uptime: `${Math.floor(uptime / 60)}m ${Math.floor(uptime % 60)}s`,
      db: {
        status: dbStatus,
        readyState: dbState
      },
      system: {
        memory: {
          rss: `${Math.round(memoryUsage.rss / 1024 / 1024)} MB`,
          heapTotal: `${Math.round(memoryUsage.heapTotal / 1024 / 1024)} MB`,
          heapUsed: `${Math.round(memoryUsage.heapUsed / 1024 / 1024)} MB`
        },
        pid: process.pid,
        nodeVersion: process.version
      }
    });
  } catch (error) {
    res.status(503).json({
      status: 'unhealthy',
      timestamp: new Date().toISOString(),
      error: error.message
    });
  }
}

export { handleHealthCheck };