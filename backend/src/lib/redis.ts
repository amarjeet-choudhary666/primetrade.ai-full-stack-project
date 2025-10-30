import axios from 'axios';

const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;

class UpstashRedis {
  private client: any;

  constructor() {
    if (process.env.REDIS_ENABLED === 'true' && redisUrl && redisToken) {
      this.client = axios.create({
        baseURL: redisUrl,
        headers: {
          Authorization: `Bearer ${redisToken}`,
          'Content-Type': 'application/json',
        },
      });
      console.log('Upstash Redis REST client initialized');
    } else {
      console.log('Redis is disabled or credentials missing');
    }
  }

  async get(key: string): Promise<string | null> {
    if (!this.client) return null;
    try {
      const response = await this.client.get(`/get/${key}`);
      return response.data.result;
    } catch (error: any) {
      console.log('Redis GET error:', error.message);
      return null;
    }
  }

  async setEx(key: string, ttl: number, value: string): Promise<boolean> {
    if (!this.client) return false;
    try {
      const response = await this.client.post(`/setex/${key}/${ttl}`, value, {
        headers: {
          'Content-Type': 'text/plain',
        },
      });
      return response.data.result === 'OK';
    } catch (error: any) {
      console.log('Redis SETEX error:', error.response?.data || error.message);
      return false;
    }
  }

  async del(key: string): Promise<boolean> {
    if (!this.client) return false;
    try {
      const response = await this.client.post(`/del/${key}`);
      return response.data.result > 0;
    } catch (error: any) {
      console.log('Redis DEL error:', error.message);
      return false;
    }
  }
}

const redisClient = new UpstashRedis();

export default redisClient;