import { useState } from "react";
import Alert from "./components/Alert";
import Button from "./components/Button";

function App() {
  const [alertsVisible, setAlertVisibility] = useState(false);
  return (
    <div>
      {alertsVisible && (
        <Alert onClose={() => setAlertVisibility(false)}>My alert</Alert>
      )}
      <Button color="solid" onClick={() => setAlertVisibility(true)}>
        Butonul meu
      </Button>
      ;
    </div>
  );
}
export default App;
