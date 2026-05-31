import { useEffect, useState } from "react";
import Form from "./Form";
import Table from "./Table";
function App() {
  const [items, setItems] = useState([]);
  const [reqType, setReqType] = useState("posts");
  const [fetchError, setFetchError] = useState(null);
  const [isloading, setIsLoading] = useState(true);
  const API__URL = `https://jsonplaceholder.typicode.com/`;

  useEffect(() => {

    const fetchData = async () => {
      try {
        const response = await fetch(`${API__URL}${reqType}`);
        if (!response.ok) throw Error("Fail to fetch data from server...");
        const data = await response.json();
        setItems(data);
      } catch (err) {
        console.log(err.message);
        setFetchError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    setTimeout(() => {
      fetchData();
    }, 2000);

  }, [reqType]);

  return (
    <div>
      <Form
        reqType={reqType}
        setReqType={setReqType}
      />
      <div>
        {isloading && <p style={{ color: "green", textAlign: "center", marginTop: "4rem" }}>loading....</p>}
        {fetchError && <p style={{ color: "red", textAlign: "center", marginTop: "3rem" }}>Error:{fetchError}</p>}
        {!isloading && !fetchError && <Table
          items={items}
        />}
      </div>
    </div>
  )
}
export default App;