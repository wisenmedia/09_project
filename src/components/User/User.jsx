import { useParams } from "react-router-dom";

function User() {
  //import --useParams() documentation
  const { userid } = useParams();
  return (
    <div className="bg-orange-700 font-semibold text-center py-2 text-2xl">
      <h1> Welcome user: {userid}</h1>
    </div>
  );
}

export default User;
