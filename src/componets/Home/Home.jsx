import LatestPriducts from "../LatestOridycts/LatestPriducts";


const latestProductsPromise = fetch('http://localhost:3000/latest-products')
.then(res => res.json());
const Home = () => {
    return (
        <div>
            <h1 className="bg-primary">hllo bangladesh</h1>
            <LatestPriducts latestProductsPromise={latestProductsPromise}></LatestPriducts>
        </div>
    );
};

export default Home;