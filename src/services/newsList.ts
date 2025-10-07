import {getHeaders} from '../signature.js';
import axios from 'axios';
import {logError} from '../utils/axios.js';

const newsListUrl = 'https://vapp.tmuyun.com/api/article/channel_list?channel_id=63f71f6c79f6be634794c207&isRecommend=0&is_new=1&size=50';

const getNewsList = async (): Promise<string[]> => {
  const headers = await getHeaders(newsListUrl);

  try {
    const {data: {data: newsListResponseData}} = await axios.get(newsListUrl, {headers});

    return newsListResponseData.article_list
      .filter((article: any) => article.doc_type === 2)
      .map((article: any) => article.id);
  } catch (error: any) {
    logError(error);
    throw error;
  }
};

export default getNewsList;
