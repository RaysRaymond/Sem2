const LocalStorageExample = () => {

  const fruitsArray = ["Apple", "Banana", "Coffee"]



  // Set item in local storage
  localStorage.setItem('username', 'JohnDoe');
  localStorage.setItem("age", 55)
  localStorage.setItem("isMalaysian", true)

  //localStorage.setItem('fruits', fruitsArray)
  localStorage.setItem('fruits', JSON.stringify(fruitsArray))
  
  
  // Get item from local storage
  const nonExistentItem = localStorage.getItem('nonExistentKey');
  const username = localStorage.getItem("username")
  const age = localStorage.getItem("age")
  const isMalaysian = localStorage.getItem('isMalaysian')

  const storedFruits = localStorage.getItem("fruits")

  const convertedIntoArrayFruits = JSON.parse(storedFruits)
  console.log(storedFruits)
  console.log(convertedIntoArrayFruits)

  if(username == null){
    //logic go here if the user is not logged in
  }


  console.log(age + 30)
  console.log(typeof(isMalaysian))
  return (
    <div>
      <ul>
        {convertedIntoArrayFruits.map((fruit, index) => (
          <li key={index}>{fruit}</li>
        ))}
      </ul>
    </div>
  )

  return(
    <div>
      <p>Username:{username}</p>
      <p>Age: {age}</p>
      <p>Are they Malaysian?:{isMalaysian}</p>
      <p>Non Existent Item: {typeof (nonExistentItem)}</p>
    </div>
  )}

export default LocalStorageExample;

//deleting from ur local storage

localStorage.removeItem('username') //if u remove the username and then u try to get with console log u will get a null.

//u can nuke your emtire local storage
localStorage.clear()//all your data will be gone(null)

//if u replace the local storage with session storage it will all be destroyed upon leaving for the data

