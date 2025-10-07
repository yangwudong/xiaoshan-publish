import {getHeaders} from '../signature.js';
import axios from 'axios';
import {logError} from '../utils/axios.js';

const signInUrl = 'https://vapp.tmuyun.com/api/user_mumber/sign';

const signIn = async () => {
  const headers = await getHeaders(signInUrl);

  try {
    const {data: signInResponseData} = await axios.get(signInUrl, {headers});

    return signInResponseData;
  } catch (error: any) {
    logError(error);
    throw error;
  }
};

export default signIn;
