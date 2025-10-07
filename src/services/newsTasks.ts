import getNewsList from './newsList.js';
import readNews from './newsRead.js';
import commentNews from './newsComment.js';
import likeNews from './newsLike.js';
import shareNews from './newsShare.js';
import {newsTasksConfig} from '../config.js';

// Define task configuration
type NewsTaskType = 'reading' | 'commenting' | 'liking' | 'sharing';

type NewsTask = {
  name: NewsTaskType;
  action: (newsId: string) => Promise<any>;
  limit: number;
};

const newsTasks: NewsTask[] = [
  {name: 'reading', action: readNews, limit: newsTasksConfig.reading},
  {name: 'commenting', action: commentNews, limit: newsTasksConfig.commenting},
  {name: 'liking', action: likeNews, limit: newsTasksConfig.liking},
  {name: 'sharing', action: shareNews, limit: newsTasksConfig.sharing},
];

type NewsTasksResult = {
  [key in NewsTaskType]: any[];
};

// Generic task executor
const executeTask = async (newsIdList: string[], task: NewsTask): Promise<any[]> => {
  const targetNewsIds = newsIdList.slice(0, task.limit);
  const resultList = [];
  for (const newsId of targetNewsIds) {
    const result = await task.action(newsId);

    resultList.push(result);
    if (result?.score_notify?.experience) {
      console.log(`Got points after ${task.name}: `, result.score_notify);
    }
  }
  return resultList;
};

const newsTasksExecute = async (): Promise<NewsTasksResult> => {
  const newsIdList = await getNewsList();
  const tasksResult = {} as NewsTasksResult;
  // Execute all tasks sequentially
  for (const task of newsTasks) {
    tasksResult[task.name] = await executeTask(newsIdList, task);
  }

  return tasksResult;
};

export default newsTasksExecute;
