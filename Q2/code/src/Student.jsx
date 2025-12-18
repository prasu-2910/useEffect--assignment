function Student(props){
    return (<div className="student"> <p> 
        name:{props.name}</p>
        <p>age:{props.age}</p>
        <p>student:{props.isstudent?"yes":"no"}</p></div>)
}
export default Student;