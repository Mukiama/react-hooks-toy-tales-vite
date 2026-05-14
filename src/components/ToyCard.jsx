import React from "react";

function ToyCard({id, name, image, likes, deleteToy, updateToy}) {

  const handleDelete =()=> {
    fetch(`http://localhost:3001/toys/${id}`, {
      method: "DELETE",
    })
    .then(r=>{
      if (!r.ok) {throw new Error("Delete failed")}
      deleteToy(id)
    })
    .catch(error => console.log(error.message))
  }

  const handleLikes=() => {
    fetch(`http://localhost:3001/toys/${id}`, {
      method: "PATCH", 
      headers: {"Content-Type": "application/json"},
      body:JSON.stringify({likes:likes + 1})
    })
   .then(r=> {
    if (!r.ok) {throw new Error ("like failed")}
     return r.json()
   })
    .then(updatedToy =>{
      updateToy(updatedToy)
    })
    .catch(error => console.log(error.message))
  }
  return (
    <div className="card" data-testid="toy-card">
      <h2>{name}</h2>
      <img
        src={image}
        alt={"" /* Toy's Name */}
        className="toy-avatar"
      />
      <p>{likes} Likes </p>
      <button onClick= {handleLikes} className="like-btn">Like {"<3"}</button>
      <button onClick= {handleDelete} className="del-btn">Donate to GoodWill</button>
    </div>
  );
}

export default ToyCard;
