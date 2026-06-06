import IncomeExpediture from "@/components/IncomeExpediture"
import ProductCard from "@/components/ProductCard"
import SalesGraph from "@/components/SalesGraph"

const Dashboard = () => {
  return (
    <div className='h-screen flex gap-4 flex-col'>
      <div className="flex gap-4 justify-between flex-wrap">
        <ProductCard type='tablets' count={15210} />
        <ProductCard type='syrups' count={9510} />
        <ProductCard type='capsules' count={17542} />
        <ProductCard type='vials' count={13524} />
        <ProductCard type='others' count={7210} />
        <ProductCard type='expired' count={125} />
      </div>

      <SalesGraph />
      
      <IncomeExpediture />
    </div>
  )
}

export default Dashboard