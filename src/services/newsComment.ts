import {getHeaders} from '../signature.js';
import axios from 'axios';
import {logError} from '../utils/axios.js';
import {TaskResult} from '../types.js';

const newsCommentUrl = "https://vapp.tmuyun.com/api/comment/create/v2";

const commentNews = async (newsId: string): Promise<TaskResult> => {
  const headers = await getHeaders(newsCommentUrl);

  const requestBody = {
    "channel_article_id": newsId,
    "links": [],
    "content": "好"
  }
  try {
    const {data: {data: commentResponseData}} = await axios.post(newsCommentUrl, requestBody, {headers});

    return commentResponseData;
  } catch (error: any) {
    logError(error);
    throw error;
  }
};

export default commentNews;
