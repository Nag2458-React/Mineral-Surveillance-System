import axios from "axios";

const url = "https://fakestoreapi.com/users";
export async function getData() {
  return await axios.get(url);
}
