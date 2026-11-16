const Hobbies = () => {
    const hobbies = ["Volleyball", "Rock Climbing", "Basketball"]
    const noobHobbiesXML = (

        //usual way of doing it but bad
        <ul>
            <li>{hobbies[0]}</li>
            <li>{hobbies[1]}</li>
            <li>{hobbies[2]}</li>
        </ul>


    )
    return noobHobbiesXML
}

export default Hobbies