import Card from "./component/Card";
const App = () => {
  return (
    <div>
      <Card
        name="Roxuwan"
        age={22}
        course="BTec"
        isActive={true}
        email="sushant@example.com"
      />
    </div>
  );
};

export default App;
