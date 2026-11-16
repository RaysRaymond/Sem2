//jsx stands for javascript XML

const element = (<div className="myDiv" style={{paddingTop:10}}> 
<h1 id="my-heading">MY first xml element</h1></div>)

// div enclosing an h1 is not allowed.
//if you want to use multiline u have to use brackets.
//idcan be declared per html but others are different
//class -> className, style -> style ={{stylekey:value}}

//class[]

const anObject = {
    name:"Kaiven"
}

const AboutMe = () => {
    return(
        <div>
          <h2>About Me</h2>
          <p>hello my name is {name} and I'm a web developer,</p>
        </div>
    )
}