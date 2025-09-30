import { useState, useEffect } from "react";
export const useFetch = (url, initData) => {
  const [data, setData] = useState(initData);
  const [isLoading, setisLoading] = useState(true);
  const [errorMessage, seterrorMessage] = useState("");

  useEffect(() => {
    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        setData(data);
        setisLoading(false);
        seterrorMessage("");
      })
      .catch((err) => {
        seterrorMessage(err.message);
        setisLoading(false);
        setData(initData);
      });
  }, [url]);
  return {
    data,
    isLoading,
    errorMessage,
  };
};
