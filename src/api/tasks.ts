import {Hono} from 'hono';
import useLocalService from '../services/localServiceUse.js';
import newsTasksExecute from '../services/newsTasks.js';
import signIn from '../services/signIn.js';

const tasksApi = new Hono()

tasksApi.post('/task', async (c) => {
  try {
    const signInResult = await signIn();
    const newsTasksResult = await newsTasksExecute();
    const useLocalServiceResult = await useLocalService();

    return c.json({
        signIn: signInResult,
        newsTasks: newsTasksResult,
        localService: useLocalServiceResult,
      },
      200,
    );
  } catch (error: any) {
    return c.json(
      {
        error: 'Internal Server Error',
        message: error.message,
      },
      500,
    );
  }
});

export default tasksApi;
