const UserData= [
    {
        name:"selva",
        city:"trichy",
        discription:"Supply Chain Manager",
        skills:["UI/AX","FONT - END - DEVELOPER","CSS","HTML","JAVA","NOTE","JAVASCRIPT","REACT"],
        online:true,
        profile:"image/img03.jpg",

    },
    {
        name:"selva",
        city:"trichy",
        discription:"Supply Chain Manager",
        skills:["UI/AX","FONT - END - DEVELOPER","CSS","HTML","JAVA","NOTE","JAVASCRIPT","REACT"],
        online:false,
        profile:"image/img03.jpg",

    },
    {
        name:"selva",
        city:"trichy",
        discription:"Supply Chain Manager",
        skills:["UI/AX","FONT - END - DEVELOPER","CSS","HTML","JAVA","NOTE","JAVASCRIPT","REACT"],
        online:true,
        profile:"image/img03.jpg",

    },
    {
        name:"selva kumar",
        city:"Musiri",
        discription:"Planning",
        skills:["UI/AX","FONT - END - DEVELOPER","CSS","TALWINCSS","JAVA","NOTE","JAVASCRIPT","REACT"],
        online:true,
        profile:"image/img02.jpg",

    },
    {
        name:"selva kumar",
        city:"Musiri",
        discription:"Planning",
        skills:["UI/AX","FONT - END - DEVELOPER","CSS","TALWINCSS","JAVA","NOTE","JAVASCRIPT","REACT"],
        online:true,
        profile:"image/img02.jpg",

    },
    {
        name:"selva kumar",
        city:"Musiri",
        discription:"Planning",
        skills:["UI/AX","FONT - END - DEVELOPER","CSS","TALWINCSS","JAVA","NOTE","JAVASCRIPT","REACT"],
        online:true,
        profile:"image/img02.jpg",

    },
    {
        name:"selva kumar",
        city:"Musiri",
        discription:"Planning",
        skills:["UI/AX","FONT - END - DEVELOPER","CSS","TALWINCSS","JAVA","NOTE","JAVASCRIPT","REACT"],
        online:true,
        profile:"image/img02.jpg",

    },
    {
        name:"DHINESH",
        city:"trichy",
        discription:"logistic",
        skills:["UI/AX","FONT - END - DEVELOPER","CSS","BOOSTRAM","JAVA","NOTE","JAVASCRIPT","REACT"],
        online:false,
        profile:"image/img01.jpg",

    }
]
function User(props) {
    return ( <div className="card_container">
        <spam className={props.online? "pro online" : "pro offline"}>{props.online? "ONLINE" : "OFFLINE"}</spam>
        <img src={props.profile} className="img" alt="user" />
        <h3>{props.name}</h3>
        <h3>{props.city}</h3>
        <p>{props.discription}</p>
        <div className="buttons">
            <button className="primary">Massage</button>
            <button className="primary outline">Following</button>
        </div>
        <div className="skills">
        <h6>Skills</h6>
        <ul>
            {props.skills.map((skill,index)=>(
                <li key={index}>{skill}</li>
            ))}
        </ul>
        </div>
        
    </div>
    );
}

const UserCard = () => {
  return (
    <>
    {UserData.map((user,index)=>(
        <User key={index} 
        name={user.name}
        city={user.city}
        discription={user.discription}
        skills={user.skills}
        online={user.online}
        profile={user.profile}





        />
    ))}
    </>
      
    
  )
};

export default UserCard
{/*<User name="Selvakumar" city="Trichy" discription="Front - End - Developer"
      skills={["UI/AX","FONT - END - DEVELOPER","CSS","HTML","JAVA","NOTE","JAVASCRIPT","REACT"]} online={true}
      profile="image/img02.jpg" /> */}

      User.propTypes = {
        name:props.string.isRequired,
        city:propTypes.string.isRequired,
        discription:propTypes.string.isRequired,
        skills:propTypes.arrayof(propTypes.string).isRequired,
        online:propTypes.bool.isRequired,
        profile:propTypes.string.isRequired,

        



      };
