import React from "react";

const TotoList = (props) => {

  return (
    <div>
      {props.completed ? <></> : <input type="checkbox" />}
      <span>{props.Title}</span>
      <span>...</span>
    </div>
  );
};

export default TotoList;
