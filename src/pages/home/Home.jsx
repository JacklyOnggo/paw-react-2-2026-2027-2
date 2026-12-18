import { NavLink, useLoaderData, useRouteLoaderData } from "react-router";

const Home = () => {
  const { currentuser } = useRouteLoaderData("root-user");
  const data = useLoaderData("root-user");

  return (
    <div>
      <h1>WELCOME, {currentuser.name}!</h1>

      {JSON.stringify(data)}

      <NavLink to="/about" className="btn btn-primary">
        GO TO ABOUT PAGE
      </NavLink>
    </div>
  );
};

export default Home;
