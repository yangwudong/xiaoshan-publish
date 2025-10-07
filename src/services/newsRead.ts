import {getHeaders} from '../signature.js';
import axios from 'axios';
import {logError} from '../utils/axios.js';
import {getRandomBetween} from '../utils/random.js';
import {TaskResult} from '../types.js';

const getReadNewsUrl = (newsId: string) => `https://vapp.tmuyun.com/api/article/read_time?channel_article_id=${newsId}&is_end=1&read_time=${getRandomBetween(3200, 7999)}`;

const readNews = async (newsId: string): Promise<TaskResult> => {
  const url = getReadNewsUrl(newsId);
  const headers = await getHeaders(url);

  try {
    const {data: {data: readResponseData}} = await axios.get(url, {headers});

    return readResponseData;
  } catch (error: any) {
    logError(error);
    throw error;
  }
};

export default readNews;
