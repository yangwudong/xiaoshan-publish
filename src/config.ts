import type {RawAxiosRequestHeaders} from 'axios';

export const commonHeaders: RawAxiosRequestHeaders = {
  'Accept': 'application/json, text/plain, */*',
  'Accept-Language': 'zh-CN,zh-Hans;q=0.9',
  'Accept-Encoding': 'gzip, deflate, br',
  'User-Agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148;;xsb;xsb_xiaoshanfabu;7.1.2;Appstore;native_app;7.5.0',
}

export const newsTasksConfig = {
  reading: 8,
  commenting: 5,
  liking: 10,
  sharing: 5,
};
