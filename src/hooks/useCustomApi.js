import { useEffect, useState } from "react";
// import axios from "axios";

import HTTPService from "../services/httpService";

const useCustomApi = (url) => {
  const [data, setData] = useState([]);
  const [isError, setIsError] = useState(false);

  const fetchData = async (URL) => {
    try {
      const response = await HTTPService.get(`${URL}`);
      //   console.log("RES===>", response);
      const data = await response?.data;
      //   console.log("DATA RETURNED ====>", data);
      setData(data);
    } catch (error) {
      //   console.log("ERROR===>", error.message);
      setIsError(true);
    }
  };
  //   fetchData();
  useEffect(() => {
    fetchData(url);
  }, [url]);
  return {
    data,
    isError,
  };
};

export default useCustomApi;
