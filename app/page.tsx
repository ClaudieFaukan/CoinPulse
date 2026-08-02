import Image from "next/image";
import DataTable from "@/components/DataTable";
import {fetcher} from "@/lib/coingecko.action";
import {formatCurrency} from "@/lib/utils";


const Home = async( ) => {

    const coin = await fetcher<CoinDetailsData>('coins/bitcoin');
    const trendingCoins = await fetcher<{ coins: TrendingCoin }>('coins/trending',undefined,300);

    return (
   <main className='main-container'>
     <section className='home-grid'>
<div id="coin-overview">
  <div className="header">
    <Image src={coin.image.large} alt={coin.name} width={56} height={56} />
  <div className="info">
    <p>{coin.name} / {coin.symbol.toLocaleUpperCase()}</p>
    <h1>{formatCurrency(coin.market_data.current_price.usd)}</h1>
  </div>
  </div>
</div>
       <p>Trending Coins</p>
         <DataTable columns={[]} data={[]} rowKey={function(row: unknown, index: number): React.Key {
                  throw new Error("Function not implemented.");
              } }/>
     </section>
     <section className='w-full mt-7 space-y-4'>
       <p>Categories</p>
     </section>
   </main>
  );
}
 export default Home;