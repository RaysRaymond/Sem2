const Hobbies = () => {
  const hobbies = ["Volleyball", "Rock Climbing", "Basketball", "Hacking"];
  const noobHobbiesXML = (
    //usual way of doing it but bad
    <ul>
      <li>{hobbies[0]}</li>
      <li>{hobbies[1]}</li>
      <li>{hobbies[2]}</li>
    </ul>
  );

  //   return noobHobbiesXML;

  //you can use a for loop, but you should use .map function for a more dynamic way of structuring the data

  const proHobbiesXML = (
    <ul>
      {hobbies.map((hobby, index) => (
        <li key={index}>{hobby}</li>
      ))}
    </ul>
  ); //we put key inside because we are rendering multiple things to uniquely identify each individual things that are running through a loop so that when you have the data react will know whats the react index value that are uniquely assigned to the data react will know which data to update based on the id
  return proHobbiesXML;
};

export default Hobbies;
