import { Link } from "react-router"
import { appRoutes } from "~/routes/routes.constants"

const HomePageContent = () => {
    return (
        <div>
            <h1 className="text-2xl font-bold">Home</h1>
            <p className="mt-2 text-gray-600">
                Welcome! Use the navigation to view charts.
            </p>
            <Link className="text-sm" to={appRoutes.public.charts.url}>Go to Charts page</Link>
        </div>
    )
}

export default HomePageContent