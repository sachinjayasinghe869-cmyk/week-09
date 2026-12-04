import React, { useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

export default function DeleteBook() {
  const params = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    axios.post("http://localhost:5000/deleteBook/" + params.id)
      .then(res => {
        console.log(res.data);
        navigate("/DisplayBooksF1");
      })
      .catch(err => {
        console.error("Error deleting book:", err);
      });
  }, [params.id, navigate]);

  return (
    <div className="container mt-4">
      <h4>Deleting book record...</h4>
    </div>
  );
}
