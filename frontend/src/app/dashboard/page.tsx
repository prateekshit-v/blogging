import React from "react";

const page = () => {
  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat opacity-90"
      style={{
        backgroundImage: "url('/assets/blog.jpeg')",
      }}
    >
      <h1 className="text-4xl text-bold py-5 text-center">
        Welcome to blogging Website
      </h1>
      <h1 className="text-3xl px-9 py-6">Blog</h1>
      <p className="px-9 max-w-150 text-bold">
        A blog, also known as weblog, is a type of website that is like a diary
        or journal. Blog organizes content in the form of categories and posts.
        Posts on a blog are presented in reverse chronological order. That means
        your latest post goes to the top of the page. That way, when you make a
        new post, it will come first and the first post will go below it. Anyone
        can create a blog and then write on that blog. Bloggers (a word for
        people who write on blogs) often write about their opinions and
        thoughts. A blog containing video material is called a video blog or
        video log, usually shortened to vlog. When a person writes on a blog,
        what they write is in the form of a post, which is a single piece of
        writing on the blog. Posts often include links to other websites. Blogs
        can have one or more writers. If they have more than one writer, they
        are often called community blogs, team blogs, or group blogs because the
        thoughts are made by more than one person.
      </p>
    </div>
  );
};

export default page;
