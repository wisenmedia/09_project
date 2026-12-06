//import React from 'react'
////import { useState } from "react";
import { useLoaderData } from "react-router-dom";

function GitHub() {
  // const [data, setData] = useState([]);

  //   useEffect(() => {
  //     fetch("https://api.github.com/users/hiteshchoudhary")
  //       .then((response) => response.json())
  //       .then((data) => {
  //         console.log(data);
  //         setData(data);
  //       });
  //   }, []);
  const data = useLoaderData();
  return (
    <div className="text-center m-4 bg-gray-500 text-white p-4  rounded-2xl">
      <div className="m-2">
        <img src={data.avatar_url} width={100} alt="avatar" />
      </div>
      <div className="flex">
        <ul className="text-1xl left-0">
          <li>Name: {data.name}</li>
          <li>Followers: {data.followers}</li>
        </ul>
      </div>
    </div>
  );
}

export default GitHub;

export const githubInfoLoader = async () => {
  const response = await fetch("https://api.github.com/users/hiteshchoudhary");
  return response.json();
};
