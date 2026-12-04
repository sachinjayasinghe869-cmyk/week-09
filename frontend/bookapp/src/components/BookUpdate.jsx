import React, { useEffect, useState } from "react";
import axios from 'axios';
import { useParams, useNavigate } from "react-router-dom";

export default function Book_UpDateForm() {
  const [state, setState] = useState({
    booktitle: "",
    author: "",
    formate: "",
    Topic: "",
    PubYear: 1990,
  });

  let url = "http://localhost:5000/";
  let params = useParams();
  let navigate = useNavigate();

  const handleChange = (e) => {
    const value = e.target.value;
    setState({
      ...state,
      [e.target.name]: value,
    });
  };

  useEffect(() => {
    axios.get(url + 'getbook/' + params.id)
      .then(res => {
        console.log("update fun", res.data);
        setState(res.data);
      })
      .catch(err => {
        console.log("Error has occurred:", err);
      });
  }, [params.id]);

  const OnSubmit = (e) => {
    e.preventDefault();
    const bookdata = {
      booktitle: state.booktitle,
      PubYear: state.PubYear,
      author: state.author,
      Topic: state.Topic,
      formate: state.formate
    };

    axios.post(url + "updatebook/" + params.id, bookdata)
      .then(res => {
        console.log(res.data);
        navigate("/DisplayBooksF1");
      })
      .catch(err => console.error(err));
  };

  return (
    <div style={{ marginTop: 10 }}>
      <h3>Update Book Id: {params.id}</h3>
      <form onSubmit={OnSubmit} method="Post">
        <div className="form-group mb-3">
          <label>Book Title: </label>
          <input
            className="form-control"
            type="text"
            name="booktitle"
            value={state.booktitle || ""}
            onChange={handleChange}
          />
        </div>

        <div className="form-group mb-3">
          <label>Book Authors: </label>
          <input
            className="form-control"
            type="text"
            name="author"
            value={state.author || ""}
            onChange={handleChange}
          />
        </div>

        <div className="form-group mb-3">
          <label>Pick Book topic: </label>
          <select
            className="form-control"
            name="Topic"
            value={state.Topic || ""}
            onChange={handleChange}
          >
            <option value="Computer Science">CS</option>
            <option value="Programming">Programming</option>
            <option value="Data Science">Data Science</option>
            <option value="AI">AI</option>
            <option value="Engineering">Engineering</option>
          </select>
        </div>

        <div className="form-group mb-3">
          <label className="me-3">Formate: </label>
          <div className="form-check form-check-inline">
            <input
              className="form-check-input"
              type="radio"
              name="formate"
              value="Hard Copy"
              checked={state.formate === "Hard Copy"}
              onChange={handleChange}
            />
            <label className="form-check-label">Hard Copy</label>
          </div>
          <div className="form-check form-check-inline">
            <input
              className="form-check-input"
              type="radio"
              name="formate"
              value="Electronic Copy"
              checked={state.formate === "Electronic Copy"}
              onChange={handleChange}
            />
            <label className="form-check-label">Electronic Copy</label>
          </div>
        </div>

        <div className="form-group mb-3">
          <label>
            Publication Year (between 1980 and 2025): <strong>{state.PubYear}</strong>
            <input
              type="range"
              className="form-range"
              name="PubYear"
              min="1980"
              max="2025"
              value={state.PubYear || 1990}
              onChange={handleChange}
            />
          </label>
        </div>

        <div className="form-group">
          <center>
            <input type="submit" value="UpDate" className="btn btn-primary" />
          </center>
        </div>
      </form>
    </div>
  );
}
