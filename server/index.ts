import express from 'express';
import cors from 'cors';
import todosRouter from './routes/todos';

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api', todosRouter);

// Health check
app.get('/health', (req, res) => {
  res.json({
    status: 'Server running!',
    timestamp: new Date().toISOString(),
    message: 'In-memory mock server for todos'
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Mock server running on http://localhost:${PORT}`);
  console.log(`📝 API endpoints:`);
  console.log(`   GET    /api/todos`);
  console.log(`   POST   /api/todos`);
  console.log(`   GET    /api/todos/:id`);
  console.log(`   PUT    /api/todos/:id`);
  console.log(`   DELETE /api/todos/:id`);
  console.log(`💾 Data stored in memory - resets on server restart`);
});