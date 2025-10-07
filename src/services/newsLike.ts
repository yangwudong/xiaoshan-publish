import {getHeaders} from '../signature.js';
import axios from 'axios';
import {logError} from '../utils/axios.js';
import {TaskResult} from '../types.js';

const newsLikeUrl = "https://vapp.tmuyun.com/api/favorite/like";

const likeNews = async (newsId: string): Promise<TaskResult> => {
  const headers = await getHeaders(newsLikeUrl);

  const params = new URLSearchParams();
  params.append('id', newsId);
  params.append('action', '1');

  try {
    const {data: {data: likeResponseData}} = await axios.post(newsLikeUrl, params, {
      headers: {...headers, 'Content-Type': 'application/x-www-form-urlencoded'},
    });

    return likeResponseData;
  } catch (error: any) {
    logError(error);
    throw error;
  }
};

export default likeNews;
