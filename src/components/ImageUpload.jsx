import { useState } from "react";
import api from "../services/api";

function ImageUpload({ setPrediction, setImage }) {

  const handleUpload = async (e) => {

    const file = e.target.files[0];

    setImage(file);

    const formData = new FormData();
    formData.append("file", file);

    const res = await api.post("/ml/classify", formData);

    setPrediction(res.data);
  };

  return (
    <input type="file" onChange={handleUpload} />
  );
}

export default ImageUpload;