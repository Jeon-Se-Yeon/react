function Car(props) {
    return <h2>I am a {props.brand}!</h2>;
}

function Garage2() {
    const carName= "Ford"; // (2)

    return (
        <div>      
            <h1>Who lives in my garage?</h1>
            <Car brand={carName} />
        </div>
    );
}

export default Garage2;