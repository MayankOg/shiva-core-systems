import { Link } from "react-router";
import { PageHero } from "../components/Bits";

export default function NotFound() {
  return (
    <>
      <PageHero title="Page not found" lead="The page you are looking for does not exist or has moved." />
      <section className="section"><div className="container"><Link className="btn" to="/">Go to the home page</Link></div></section>
    </>
  );
}
