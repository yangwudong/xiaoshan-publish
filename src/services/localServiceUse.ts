import {getHeaders} from '../signature.js';
import axios from 'axios';
import {logError} from '../utils/axios.js';
import {TaskResult} from '../types.js';

const localServiceUseUrl = "https://vapp.tmuyun.com/api/user_mumber/doTask";

const useLocalService = async (): Promise<TaskResult> => {
  const headers = await getHeaders(localServiceUseUrl);

  const params = new URLSearchParams();
  params.append('member_type', '6');

  try {
    const {data: {data: localServiceResponseData}} = await axios.post(localServiceUseUrl, params, {
      headers: {...headers, 'Content-Type': 'application/x-www-form-urlencoded'},
    });

    console.log('Use local service result: ', localServiceResponseData);
    return localServiceResponseData;
  } catch (error: any) {
    logError(error);
    throw error;
  }
};

export default useLocalService;
