import "./App.css";
import useCustomApi from "./hooks/useCustomApi";

function App() {
  const { data: usersData, isError: usersError } = useCustomApi("users");
  const { data: postsData, isError: postsError } = useCustomApi("posts");
  console.log(usersData, usersError);
  console.log(postsData, postsError);
  return <div>Custom Hooks</div>;
}

export default App;
