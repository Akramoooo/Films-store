import axios from "axios";

export const serverApi = () => {
  const baseUrl = "https://cinemaguide.skillbox.cc";

  const get = async (url: string) => {
    const response = await axios.get(baseUrl + url, {
      withCredentials: true,
    });

    return response;
  };

  const post = async (url: string, data: any) => {
    const response = await axios.post(baseUrl + url, data, {
      withCredentials: true,
    });
    return response;
  };

  const del = async (url: string) => {
    const response = await axios.delete(baseUrl + url, {
      withCredentials: true,
    });
    return response;
  };

  return {
    get,
    post,
    delete: del,
  };
};
