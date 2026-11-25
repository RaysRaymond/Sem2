import "./App.css";
import Header from "./Header.jsx";
import Post from "./Post.jsx";

function App() {
  return (
    <div className="App">
      <Header />
      <Post
        title="My first Blog Post"
        author="John Doe"
        content="This is my first Blog Post!"
        comments={["Great post!", "Thanks for sharing.", "You are the best"]} //Array structure
      />
      //you literally parse all of this into the blog post by parsing the prop
      placeholder and you could just get the entire thing inside by doing this
    </div>
  );
}

export default App;

//when u want to use a spread operator for this:

function App() {
  const posts = [
    {
      title: "My first Blog Post",
      author: "John Doe",
      content: "THis is my first Blog Post",
      comments: ["Great post!", "Thanks for sharing.", "You are the best"],
    },
    {
      title: "My second Blog Post",
      author: "Jane Doe",
      content: "THis is my first Blog Post",
      comments: ["Excellent post!", "Keep it up!", "You are amazing!"],
    },
  ];

  return (
    <div className="App">
      <Header />
      <PostList posts={posts} />
    </div>
  );
}

//export default App;
