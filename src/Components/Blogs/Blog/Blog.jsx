import React, { useEffect, useState } from 'react';
import Blogs from './Blogs';


const Blog = ({handleBookMark, handleReadTime}) => {
    const[blog,setBlog]=useState([])
    useEffect(()=>{
        fetch('blog.json')
        .then(res=>res.json())
        .then(data=>setBlog(data))
    },[])
    
    return (
        <div className='p-4'>
            <h2 className='font-bold text-2xl mb-4'>Total contents: {blog.length}</h2>

<div  className='flex flex-wrap gap-4 justify-center'>
                {
                blog.map(blogs=><Blogs key={blogs.id} blogs={blogs} handleBookMark={handleBookMark} handleReadTime={handleReadTime}></Blogs>)
            }
</div>
            
        </div>
    );
};

export default Blog;