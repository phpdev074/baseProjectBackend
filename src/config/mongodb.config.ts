import { registerAs } from '@nestjs/config';

export default registerAs('mongodb', () => ({
  uri: process.env.MONGODB_URI || 'mongodb+srv://sahilcdz:K7GziAFPRY_MCMd@cluster0.v7ptn.mongodb.net/demo?retryWrites=true&w=majority&appName=Cluster0',
})); 