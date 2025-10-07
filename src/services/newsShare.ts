import {getHeaders} from '../signature.js';
import axios from 'axios';
import {logError} from '../utils/axios.js';
import {TaskResult} from '../types.js';

const newsShareUrl = "https://vapp.tmuyun.com/api/user_mumber/doTask";

const shareNews = async (newsId: string): Promise<TaskResult> => {
  const headers = await getHeaders(newsShareUrl);

  const params = new URLSearchParams();
  params.append('target_id', newsId);
  params.append('member_type', '3');

  try {
    const {data: {data: shareResponseData}} = await axios.post(newsShareUrl, params, {
      headers: {...headers, 'Content-Type': 'application/x-www-form-urlencoded'},
    });

    return shareResponseData;
  } catch (error: any) {
    logError(error);
    throw error;
  }
};

export default shareNews;
