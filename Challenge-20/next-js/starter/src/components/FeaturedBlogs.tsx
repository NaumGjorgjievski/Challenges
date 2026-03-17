import React from "react";
import BlogItem from "./BlogItem";

interface Blog {
  id: number;
  title: string;
  excerpt: string;
  author: string;
  category: string;
  img: string;
}

interface BlogsProps {
  blogs: Blog[];
}

const FeaturedBlogs: React.FC<BlogsProps> = ({ blogs }) => {
  return (
    <section className="sec-blog bg0 p-t-60 p-b-90">
      <div className="container">
        <div className="p-b-66">
          <h3 className="ltext-105 cl5 txt-center respon1">Our Blogs</h3>
        </div>

        <div className="row">
          {blogs.map((blog: any) => (
            <BlogItem key={blog.id} blog={blog} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedBlogs;
