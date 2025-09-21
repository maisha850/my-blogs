import React from 'react';
import { FaBookmark } from "react-icons/fa";


const Blogs = ({blogs, handleBookMark, handleReadTime} ) => {
    const{author,content,coverPhoto,title}=blogs
    
    return (
        <div>
            
            <div className="card bg-base-100 w-96 shadow-sm ">
  <figure>
    <img
      src={coverPhoto}
      alt="Shoes" />
  </figure>
  <div className="card-body">
   <button onClick={()=>handleBookMark(blogs)}> <FaBookmark  size={25}/></button>

    <h2 className='text-3xl font-bold'>{author}</h2>
    <h2 className="card-title">{title}</h2>
    <p>{content}</p>
    <div className="card-actions justify-end">
      <button onClick={()=>handleReadTime(blogs.readingTime, blogs.id)} className="btn btn-primary">Mark as Read</button>
    </div>
  </div>
</div>
        </div>
    );
};

export default Blogs;