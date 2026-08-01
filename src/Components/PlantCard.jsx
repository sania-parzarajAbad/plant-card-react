import "./PlantCard.css";
const PlantCard = ({Name , Light , Days}) => {

const WaterStatus = () => {
  if (Days>7){
    return "Needs Watering"
    }else{
    return "Hydrated"
}
}
const LightStatus = () => {
  if (Light==="direct"){
    return "Direct Sunlight"
    }else{

    return "Indirect Light"
}
}
return (
<div className="card">
<h2>{Name}</h2>

<div className="section">
 <p> Water Status : {WaterStatus()} </p>
</div>

<div className="section">
 <p> Light Needs : {LightStatus()} </p>
</div>

<p className="days">
 Days since watered : {Days}
</p>
</div>
)
}
export default PlantCard