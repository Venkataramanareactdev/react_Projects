import data from "./data";
import { useState } from "react";
import "./style.css";
import React from "react";

export default function Accordian() {
  const [selected, setselected] = useState(null);

  function handle(getCurrentId) {
    setselected(getCurrentId === selected ? null : getCurrentId);
  }
  return (
    <div className="accordian">
      <div className="datas">
        {data && data.length > 0 ? (
          data.map((dataItem) => (
            <div className="Items">
              <div onClick={() => handle(dataItem.id)} className="title">
                <h3>{dataItem.question}</h3>
                <span>
                  {selected === dataItem.id ? (
                    <i class="fa-solid fa-chevron-up"></i>
                  ) : (
                    <i class="fa-solid fa-chevron-down"></i>
                  )}
                </span>
              </div>
              {selected === dataItem.id ? (
                <div className="content">{dataItem.answer}</div>
              ) : null}
            </div>
          ))
        ) : (
          <div> No Data Found</div>
        )}
      </div>
    </div>
  );
}
