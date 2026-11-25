import Comment from "./Comment";
export default function Post(props) {
  //props can be used as a parameter u can pass in
  console.log(props);

  //what is comments?
  //
  return (
    <div>
      <h2>{props.title}</h2>
      <p>By {props.author}</p>
      <p>{props.content}</p>
      {props.comments.map((comment, index) => (
        <Comment key={index} text={comment} />
      ))}
      //getting the entire thing by iterating over everything with arrow
      function
    </div>
  );
}

//for destructuring,
/*
your answer:

const postDestructured = {
  title,
  author,
  content,
  comment,
};

const { title, author, content, comments } = postDestructured;

console.log(title);
console.log(author);
console.log(content);
console.log(comments);*/

//the answer from the lecturer
