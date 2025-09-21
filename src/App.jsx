
import React, { useState } from 'react';
import './index.css'
import Navbar from './Components/Blogs/Navbar/Navbar';
import Blog from './Components/Blogs/Blog/Blog';


const App = () => {
const[bookmark, setBookmark]=useState([])
  const handleBookMark=(blog)=>{
setBookmark([...bookmark,blog])
}
const removeBookMark=(id)=>{
  const filteredBtn=bookmark.filter(book=>book.id!==id)
  setBookmark(filteredBtn)
}

const[readTime, setReadTime]=useState(0)
const handleReadTime=(readingTime, id)=>{
  
const readTimes=readTime+Number(readingTime);
setReadTime(readTimes)
removeBookMark(id)
}

  return (
    <div>
      <Navbar></Navbar>
    
      <div className="main-container flex gap-2 text-center w-11/12 mx-auto">
        <div className="left-side w-[70%] shadow-xl rounded-xl ">
          
            <Blog handleBookMark={handleBookMark} handleReadTime={handleReadTime}></Blog>
        </div>
        <div className="right-side w-[30%] shadow-xl rounded-xl p-3">
          <h3 className='text-xl font-bold text-red-500'>Reading Time: {readTime}</h3>
          <h3 className='text-xl font-bold'>Bookmarks: {bookmark.length}</h3>
          {
            bookmark.map(book=><div key={book.id} className='flex gap-2 justify-center bg-red-300 rounded-xl p-3 shadow-md mt-3'>
              <p>{book.title}</p>
              <button onClick={()=>removeBookMark(book.id)}>x</button>
            </div>

            )
          }
        </div>
      </div>
      
    </div>
  );
};

export default App;