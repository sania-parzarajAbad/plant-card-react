import PlantCard from "./components/PlantCard"

const App = () => {
 return (
  <div>
    <PlantCard Name="Cactus 🌵" Days={5} Light="direct" />
    <PlantCard Name="SpiderPlant 🕷️" Days={3} Light="direct"/>
    <PlantCard Name="Tulip 🌷" Days={8} Light="indirect"/>
    <PlantCard Name="SunFlower 🌻" Days={6} Light="direct"/>
    <PlantCard Name="Clover ☘️" Days={9} Light="indirect"/>
  </div>
)
}
export default App